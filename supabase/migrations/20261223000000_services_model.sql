-- D30: three independent services, private prices, leads and orders by service.
-- Additive only: nothing is dropped or removed, so the currently deployed code
-- keeps working. Run in the "Purple Cove Labs Website" project through the SQL
-- tool (the migration history is out of sync with the repo: never `db push`).
-- No prices are seeded.

-- ─── services: public content ───────────────────────────────────────────────
create table public.services (
  id text primary key check (id in ('presence', 'frecuente', 'operations')),
  sort_order int not null default 0,
  availability text not null default 'available' check (availability in ('available', 'coming_soon', 'hidden')),
  tagline text not null default '',
  outcome text not null default '',
  chips text[] not null default '{}',
  ideal_for text[] not null default '{}',
  receives jsonb not null default '[]',
  monthly jsonb not null default '[]',
  needs text not null default '',
  notes text[] not null default '{}',
  pdf_url text,
  pdf_meta text,
  updated_at timestamptz not null default now()
);
create trigger services_updated_at before update on public.services
  for each row execute function public.set_updated_at();
alter table public.services enable row level security;
create policy "services public read" on public.services
  for select using (availability <> 'hidden' or public.is_admin());
create policy "services admin write" on public.services for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- ─── service_private: prices and notes, never public ────────────────────────
create table public.service_private (
  service_id text primary key references public.services (id) on delete cascade,
  setup_price numeric(12, 2) check (setup_price >= 0),
  monthly_price numeric(12, 2) check (monthly_price >= 0),
  prepaid_discount_pct numeric(5, 2) check (prepaid_discount_pct between 0 and 100),
  payment_split text not null default '',
  internal_notes text not null default '',
  extras jsonb not null default '[]',
  updated_at timestamptz not null default now()
);
create trigger service_private_updated_at before update on public.service_private
  for each row execute function public.set_updated_at();
alter table public.service_private enable row level security;
create policy "service_private admin only" on public.service_private for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
revoke all on public.service_private from anon;

-- ─── leads, orders, bookings ────────────────────────────────────────────────
alter table public.market_leads
  add column if not exists service text check (service in ('presence', 'frecuente', 'operations')),
  add column if not exists answers jsonb,
  add column if not exists admin_notes text;
create index if not exists idx_market_leads_service on public.market_leads (service);

alter table public.orders
  add column if not exists service text check (service in ('presence', 'frecuente', 'operations')),
  add column if not exists payment_stages jsonb;
-- Orders created from a lead by service have no old plan key.
alter table public.orders alter column tier_key drop not null;

alter table public.market_bookings
  add column if not exists service text check (service in ('presence', 'frecuente', 'operations'));

-- Backfill only where the source says which service it was.
update public.market_leads set service = 'operations' where service is null and source like 'operations_form%';
update public.market_leads set service = 'frecuente' where service is null and source = 'oryn-frecuente-waitlist';
update public.market_leads set service = 'presence' where service is null and source = 'servicios_form';

-- ─── seed: public content (same words as lib/services.ts) ───────────────────
insert into public.services
  (id, sort_order, availability, tagline, outcome, chips, ideal_for, receives, monthly, needs, notes)
values
  ('presence', 1, 'available',
   'Que lo encuentren, y que se enamoren.',
   'Una página web a la altura de su trabajo, su lugar en Google y un asistente que recibe a cada visitante como usted lo haría.',
   array['Página web', 'Google', 'Asistente'],
   array['Diseño y arquitectura', 'Clínicas y consultorios', 'Firmas profesionales', 'Inmobiliarias', 'Tiendas y marcas', 'Restaurantes y cafés'],
   '[{"title":"Su página web","text":"Hermosa en el teléfono y en la computadora, hecha con su marca y sus fotos."},{"title":"Páginas para sus servicios principales","text":"Hasta cinco, con lo que su cliente quiere saber antes de escribirle."},{"title":"Su ficha en Google y en el mapa","text":"Fotos, horario, dirección y un botón para escribirle."},{"title":"Un asistente que recibe","text":"Contesta las dudas de siempre, toma los datos y se los entrega a usted."},{"title":"Reseñas bien cuidadas","text":"Le ayudamos a pedirlas y a responderlas, con educación y a tiempo."},{"title":"Un resumen cada mes","text":"Cuánta gente lo visitó, cuántos le escribieron y de dónde llegaron."}]'::jsonb,
   '[{"key":"conversations","value":"Hasta 150","label":"conversaciones al mes"},{"value":"Hasta 5","label":"páginas de servicios en total"},{"key":"people","value":"2","label":"personas de su equipo con acceso"},{"key":"summary","value":"Mensual","label":"resumen de resultados"}]'::jsonb,
   'Su lista de servicios, su horario, las preguntas que más le hacen, sus fotos y su visto bueno antes de publicar.',
   '{}'),
  ('frecuente', 2, 'coming_soon',
   'Que vuelvan. Y que vuelvan otra vez.',
   'Una tarjeta digital, reservas por WhatsApp y el mensaje justo para que sus clientes regresen. Sin aplicaciones y sin cartón.',
   array['Tarjeta digital', 'Reservas', 'Mensajes que invitan'],
   array['Restaurantes y bares', 'Gimnasios y estudios', 'Salones y barberías', 'Spas y estética', 'Clínicas y consultorios', 'Cafés y tiendas'],
   '[{"title":"Su tarjeta digital","text":"Escanean un código y listo. Cada visita suma y los premios los elige usted."},{"title":"Un \"lo extrañamos\" a tiempo","text":"Cuando alguien deja de venir, recibe una invitación sincera."},{"title":"Reservas con memoria","text":"Reservan por WhatsApp y su equipo ya sabe qué les gusta."},{"title":"Fechas que se celebran","text":"Un detalle en su cumpleaños, enviado a tiempo."},{"title":"Sus clientes de oro","text":"Sepa quiénes son e invítelos a algo especial."},{"title":"Reseñas que hablan bien","text":"Se piden justo después de una buena experiencia."}]'::jsonb,
   '[{"key":"conversations","value":"Hasta 600","label":"conversaciones al mes"},{"value":"1","label":"local"},{"key":"people","value":"5","label":"personas de su equipo con acceso"},{"key":"summary","value":"Semanal","label":"resumen de resultados"}]'::jsonb,
   'Los premios que quiere dar, su horario de reservas y que su equipo invite a escanear.',
   array['Las campañas por WhatsApp se cobran aparte, con un tope mensual que usted aprueba.']),
  ('operations', 3, 'available',
   'Su negocio contesta, aunque usted no pueda.',
   'Un equipo digital que responde a sus clientes, agenda, da seguimiento y trae nuevas oportunidades. Nosotros lo ponemos a trabajar y lo cuidamos por usted.',
   array['Responde', 'Agenda', 'Da seguimiento', 'Trae clientes'],
   array['Inmobiliarias', 'Constructoras y proyectos', 'Clínicas y consultorios', 'Venta de vehículos', 'Diseño y mobiliario', 'Servicios y talleres'],
   '[{"title":"Alguien que siempre contesta","text":"Responde por WhatsApp a toda hora, pregunta lo necesario y agenda la visita o la cita. Si hace falta una persona, le avisa a su equipo."},{"title":"Videos que dan ganas de ir","text":"Usted graba con su teléfono. Nosotros le devolvemos un video bonito, con títulos y su marca."},{"title":"Un plan claro cada lunes","text":"Su meta del mes, convertida en las pocas tareas que de verdad la acercan."},{"title":"Nuevas oportunidades","text":"Cada mes, un resumen de cómo se mueve su mercado y mensajes personales para la gente que ya tiene en su lista."},{"title":"Instagram siempre activo","text":"Doce publicaciones al mes, con sus videos incluidos, que contestan lo que sus clientes preguntan. Quien comenta recibe su guía por mensaje."},{"title":"Anuncios que cuidan su dinero","text":"Probamos tres versiones y ponemos su presupuesto en la que más clientes trae."},{"title":"Una página para cada propiedad","text":"O servicio, o producto. Hasta 20 activas a la vez, con fotos y botón para agendar."},{"title":"Su lugar en Google","text":"Que lo encuentren en el mapa, con buenas reseñas y una guía nueva cada mes sobre su zona o su especialidad."},{"title":"Seguimiento sin olvidos","text":"Un resumen antes de cada llamada, la propuesta lista después y el mensaje correcto hasta que el cliente decida."},{"title":"Clientes que vuelven y recomiendan","text":"Cada tres meses, un saludo útil a quien ya le compró, y el pedido amable de que lo recomiende."}]'::jsonb,
   '[{"key":"conversations","value":"Hasta 400","label":"conversaciones al mes"},{"value":"12","label":"publicaciones de Instagram al mes, 4 de ellas videos con lo que usted grabe"},{"value":"Hasta 20","label":"páginas activas a la vez, de propiedades, servicios o productos"},{"value":"1","label":"campaña de anuncios al mes"},{"value":"1","label":"resumen de su mercado al mes"},{"value":"1","label":"guía al mes sobre su zona o su especialidad"},{"value":"Cada semana","label":"cuidamos su ficha en Google"},{"key":"people","value":"5","label":"personas de su equipo con acceso"},{"key":"summary","value":"Cada lunes","label":"plan y resumen"}]'::jsonb,
   'Su información y sus respuestas aprobadas, los videos que grabe con su teléfono y una persona de contacto en su equipo.',
   array['Las campañas por WhatsApp se cobran aparte, con un tope mensual que usted aprueba.', 'El presupuesto de sus anuncios lo paga usted directamente a Meta.'])
on conflict (id) do nothing;

insert into public.service_private (service_id) values ('presence'), ('frecuente'), ('operations')
on conflict (service_id) do nothing;
