"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

// Opening of /servicios. Three slow color lights (one per service) behind the
// headline are the page's one ambient moment; everything else stays quiet.
export function ServicesIntro() {
  return (
    <section aria-labelledby="servicios-titulo" className="relative isolate overflow-hidden px-4 pb-6 pt-12 sm:px-6 md:pb-10 md:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_50%,transparent)]">
        <div className="animate-drift absolute -left-24 -top-24 h-[24rem] w-[24rem] rounded-full bg-[#2563eb]/25 blur-3xl" />
        <div className="animate-drift absolute left-[38%] -top-32 h-[22rem] w-[22rem] rounded-full bg-[#059669]/22 blur-3xl [--drift-x:-50px] [--drift-y:40px] [animation-duration:19s]" />
        <div className="animate-drift absolute -right-16 -top-16 h-[24rem] w-[24rem] rounded-full bg-[#ea580c]/22 blur-3xl [--drift-x:-30px] [animation-duration:22s]" />
      </div>
      <div className="mx-auto max-w-6xl">
        <motion.h1
          id="servicios-titulo"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="max-w-[18ch] text-[2.6rem] font-semibold leading-[1.02] text-ink sm:text-6xl lg:text-[4.4rem]"
        >
          Tres servicios. Cada uno resuelve algo distinto.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          className="mt-6 max-w-[50ch] text-lg leading-relaxed text-body sm:text-xl"
        >
          Elija el que necesita su negocio, o responda cinco preguntas y le decimos cuál le conviene.
        </motion.p>
        <motion.a
          href="#cuestionario"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          className="mt-7 inline-flex h-12 items-center rounded-full border border-accent/30 bg-surface px-6 text-[15px] font-medium text-ink transition-colors hover:border-accent hover:bg-accent-soft hover:text-accent"
        >
          Ayúdeme a elegir
        </motion.a>
      </div>
    </section>
  );
}
