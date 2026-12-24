-- Oryn Operations includes its own listing website: say the property pages
-- live in one site. Only the two affected entries change, so other edits made
-- in the admin are kept. Run in the "Purple Cove Labs Website" project through
-- the SQL tool (never `db push`).
update public.services
set
  receives = (
    select jsonb_agg(
      case when item->>'title' = 'Una página para cada propiedad' then jsonb_build_object(
        'title', 'Su sitio web de listados',
        'text', 'Un solo sitio donde cada propiedad, servicio o producto tiene su página completa, con fotos y botón para agendar. Hasta 20 activas a la vez.'
      ) else item end order by position)
    from jsonb_array_elements(receives) with ordinality as r(item, position)
  ),
  monthly = (
    select jsonb_agg(
      case when item->>'label' = 'páginas activas a la vez, de propiedades, servicios o productos' then
        jsonb_set(item, '{label}', to_jsonb('páginas activas a la vez en su sitio, de propiedades, servicios o productos'::text))
      else item end order by position)
    from jsonb_array_elements(monthly) with ordinality as m(item, position)
  )
where id = 'operations';
