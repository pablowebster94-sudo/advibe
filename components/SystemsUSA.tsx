import Reveal from "@/components/motion/Reveal";

export default function SystemsUSA() {
  return (
    <section id="sistemas" className="relative overflow-hidden bg-[#05070a] py-24 sm:py-28">
      <div className="pointer-events-none absolute -right-48 top-0 h-[36rem] w-[36rem] rounded-full border border-lime-300/[0.08]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-lime-300/90">Sistemas propios</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">También construimos sistemas que trabajan por tu negocio.</h2>
        </div>

        <Reveal><div id="eeuu" className="mt-14 grid gap-8 rounded-[2rem] border border-lime-300/40 bg-[radial-gradient(circle_at_90%_10%,rgba(120,217,79,0.16),transparent_40%),#0b171e] p-8 sm:p-12 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-lime-300">Para negocios de servicios en Estados Unidos</p>
            <h3 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-6xl">Never miss a <span className="text-lime-300">customer.</span></h3>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">Un sistema que responde al instante cada llamada perdida y cada mensaje, y agenda la visita solo. Empezamos con empresas de HVAC y plomería en Long Island (Nassau y Suffolk).</p>
            <p className="mt-3 text-sm leading-6 text-slate-400">Ya trabajamos con negocios en EE. UU., como G3L Handyman Solutions.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="https://demo.advibeagencia.com" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-lime-400 px-7 py-4 text-sm font-semibold text-[#07101a] transition hover:-translate-y-0.5 hover:bg-lime-300">Ver el demo <span className="ml-2">↗</span></a>
              <a href={`https://wa.me/593984966335?text=${encodeURIComponent("Hi, I want to learn more about Never miss a customer.")}`} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-white transition hover:border-lime-300/50 hover:text-lime-300">Book a call</a>
            </div>
          </div>
          <div className="flex flex-col justify-center rounded-[1.5rem] border border-white/10 bg-[#05070a]/70 p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Inversión</p>
            <p className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white">A la medida de tu negocio</p>
            <p className="mt-3 text-sm leading-6 text-slate-400">Te mostramos el demo y armamos la propuesta según tu zona y tu servicio.</p>
            <a href={`https://wa.me/593984966335?text=${encodeURIComponent("Hi, I want a quote for Never miss a customer.")}`} target="_blank" rel="noreferrer" className="mt-6 inline-flex w-fit items-center rounded-full border border-lime-300/50 px-5 py-3 text-sm font-semibold text-lime-300 transition hover:bg-lime-300 hover:text-[#07101a]">Consultar <span className="ml-2">↗</span></a>
          </div>
        </div></Reveal>

        <Reveal delay={0.1}><div className="mt-6 grid gap-6 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 sm:p-10 lg:grid-cols-[auto_1fr] lg:items-center">
          <span className="text-3xl font-semibold tracking-[-0.06em] text-lime-300">JARVIS</span>
          <div>
            <h3 className="text-2xl font-semibold tracking-[-0.03em] text-white">Nuestro propio asistente operativo</h3>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">Construimos JARVIS para organizar la operación diaria de nuestra agencia en un solo lugar. Es la prueba de que diseñamos sistemas a medida y los usamos nosotros mismos.</p>
          </div>
        </div></Reveal>
      </div>
    </section>
  );
}
