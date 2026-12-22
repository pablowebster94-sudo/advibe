"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import Button from "@/components/ui/Button";
import EventButton from "@/components/EventButton";
import CountUp from "@/components/motion/CountUp";

const rotatingWords = ["clientes.", "ventas.", "citas."];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const interval = window.setInterval(() => {
      setWordIndex((current) => (current + 1) % rotatingWords.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [reduce]);

  const enter = (delay: number) => (reduce ? {} : { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } });

  return (
    <section id="home" className="relative isolate overflow-hidden bg-[#05070a] px-6 pb-24 pt-12 sm:pb-28 sm:pt-16 lg:px-10 lg:pb-32 lg:pt-20">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_35%,rgba(120,217,79,0.16),transparent_28%),radial-gradient(circle_at_15%_75%,rgba(36,86,145,0.14),transparent_30%),linear-gradient(135deg,#05070a_0%,#071018_58%,#07100b_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-lime-300/50 to-transparent" />
      <motion.div aria-hidden="true" animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} className="pointer-events-none absolute -right-64 top-20 -z-10 h-[42rem] w-[42rem] rounded-full border border-dashed border-white/[0.07]" />
      <motion.div aria-hidden="true" animate={reduce ? undefined : { rotate: -360 }} transition={{ duration: 45, repeat: Infinity, ease: "linear" }} className="pointer-events-none absolute right-[-10rem] top-48 -z-10 h-[30rem] w-[30rem] rounded-full border border-lime-300/[0.12]" />
      <motion.div aria-hidden="true" animate={reduce ? undefined : { opacity: [0.35, 0.7, 0.35], scale: [1, 1.08, 1] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="pointer-events-none absolute right-[8%] top-[30%] -z-10 h-72 w-72 rounded-full bg-lime-400/20 blur-[90px]" />

      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">
          <div>
            <motion.p {...enter(0)} className="mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.34em] text-lime-300/90">
              <span className="h-px w-8 bg-lime-300" /> Para empresas de Ecuador y Estados Unidos
            </motion.p>
            <motion.p {...enter(0.08)} className="mb-5 text-lg font-medium text-slate-300 sm:text-xl">¿Tus anuncios gastan, pero no te escriben clientes?</motion.p>
            <motion.h1 {...enter(0.16)} className="max-w-5xl text-[clamp(3.4rem,8vw,8rem)] font-semibold leading-[0.86] tracking-[-0.075em] text-white">
              <span className="block">Convertimos</span>{" "}
              <span className="block">anuncios en</span>{" "}
              <span className="relative block [perspective:900px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={rotatingWords[wordIndex]}
                    initial={{ rotateX: -90, opacity: 0, filter: "blur(8px)" }}
                    animate={{ rotateX: 0, opacity: 1, filter: "blur(0px)" }}
                    exit={{ rotateX: 90, opacity: 0, filter: "blur(8px)" }}
                    transition={{ duration: 0.55, ease }}
                    style={{ transformOrigin: "50% 60%" }}
                    className="inline-block whitespace-nowrap bg-gradient-to-r from-lime-300 via-lime-200 to-emerald-300 bg-clip-text text-transparent"
                  >
                    {rotatingWords[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.h1>
            <motion.p {...enter(0.26)} className="mt-9 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Contenido, Meta Ads, web y automatización de WhatsApp en un solo sistema para que tu empresa reciba mensajes de clientes reales y no deje ninguno sin responder.
            </motion.p>
            <motion.div {...enter(0.34)} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <EventButton href="#contacto" eventName="hero_diagnostic_cta" eventParams={{ source: "interactive_hero" }} leadOnClick className="group inline-flex items-center justify-center rounded-full bg-lime-400 px-7 py-4 text-sm font-semibold text-[#07101a] shadow-[0_18px_60px_-25px_rgba(120,217,79,.7)] transition hover:-translate-y-1 hover:bg-lime-300">Analizar mi negocio <span className="ml-2 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span></EventButton>
              <Button href="#resultados" variant="secondary" className="rounded-full border-white/10 bg-white/[0.03] px-7 py-4 text-white hover:border-white/20 hover:bg-white/[0.08]">Ver resultados</Button>
            </motion.div>
            <motion.div {...enter(0.44)} className="mt-12 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/10 pt-8">
              <div>
                <p className="text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl"><CountUp to={353} suffix=" mil" /></p>
                <p className="mt-1 text-xs leading-5 text-slate-400">vistas en un reel de AM Motorsport</p>
              </div>
              <div>
                <p className="text-3xl font-semibold tracking-[-0.05em] text-lime-300 sm:text-4xl"><CountUp to={0.1} decimals={2} prefix="$" /></p>
                <p className="mt-1 text-xs leading-5 text-slate-400">por conversación en nuestra mejor campaña</p>
              </div>
              <div>
                <p className="text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl"><CountUp to={178} /></p>
                <p className="mt-1 text-xs leading-5 text-slate-400">conversaciones para Paola Miguitama</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 40, rotate: 4 }}
            animate={reduce ? undefined : { opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease }}
            className="relative mx-auto w-full max-w-[300px] lg:mx-0 lg:justify-self-end"
          >
            <motion.div animate={reduce ? undefined : { y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
              <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] border border-white/10 bg-black shadow-[0_40px_120px_-40px_rgba(120,217,79,.55)]">
                <video src="/videos/am-forsa-reel.mp4" poster="/videos/am-forsa-reel.jpg" autoPlay muted loop playsInline controls preload="metadata" aria-label="Reel del Suzuki Forsa producido por AdVibe para AM Motorsport" className="h-full w-full object-cover" />
              </div>
              <div className="relative -mt-10 mx-4 rounded-[1.5rem] border border-white/10 bg-[#0b141c]/90 p-5 backdrop-blur-md">
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-lime-300">Trabajo real · AM Motorsport</p>
                <div className="mt-3 grid grid-cols-3 gap-3">
                  <div><p className="text-xl font-semibold tracking-[-0.05em] text-lime-300"><CountUp to={353} suffix=" mil" /></p><p className="text-[11px] text-slate-400">vistas</p></div>
                  <div><p className="text-xl font-semibold tracking-[-0.05em] text-white"><CountUp to={9919} /></p><p className="text-[11px] text-slate-400">me gusta</p></div>
                  <div><p className="text-xl font-semibold tracking-[-0.05em] text-white"><CountUp to={314} /></p><p className="text-[11px] text-slate-400">comentarios</p></div>
                </div>
                <a href="https://www.instagram.com/share/LI0-3M-Tn" target="_blank" rel="noreferrer" className="mt-3 inline-flex text-xs font-semibold text-lime-300 hover:text-lime-200">Verlo en Instagram ↗</a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
