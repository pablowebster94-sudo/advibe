import SectionHeading from "@/components/ui/SectionHeading";

export default function Testimonials() {
  return (
    <section id="resultados" className="relative overflow-hidden border-y border-white/10 bg-[#080d12] py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Un caso con datos"
          title="No te pedimos que creas en una promesa. Mira un resultado de campaña."
          description="Compartimos métricas de proyectos reales cuando existe información concreta que podemos mostrar."
        />

        <article className="mt-14 overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(120deg,rgba(163,230,53,0.09),rgba(255,255,255,0.025)_45%,rgba(255,255,255,0.01))]">
          <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
            <div className="flex flex-col justify-between border-b border-white/10 p-8 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-lime-300">Muebles Ideal · La Libertad</p>
                <h3 className="mt-5 text-3xl font-semibold tracking-[-0.05em] text-white sm:text-4xl">Campaña de mensajes</h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">Contenido comercial y Meta Ads orientados a generar conversaciones de potenciales clientes.</p>
              </div>
              <p className="mt-10 text-xs leading-6 text-slate-500">Caso específico de campaña. El rendimiento de futuras campañas depende de la oferta, audiencia, inversión, creatividad y atención comercial.</p>
            </div>

            <div className="grid gap-px bg-white/10 sm:grid-cols-2">
              <div className="flex min-h-52 flex-col justify-center bg-[#090f14] p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Conversaciones</p>
                <p className="mt-4 text-6xl font-semibold tracking-[-0.07em] text-white sm:text-7xl">120</p>
                <p className="mt-3 text-sm text-slate-400">Mensajes generados en la campaña reportada</p>
              </div>
              <div className="flex min-h-52 flex-col justify-center bg-[#090f14] p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Costo por conversación</p>
                <p className="mt-4 text-6xl font-semibold tracking-[-0.07em] text-lime-300 sm:text-7xl">$0,25</p>
                <p className="mt-3 text-sm text-slate-400">USD por conversación, según el registro de campaña</p>
              </div>
            </div>
          </div>
        </article>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <span className="rounded-full border border-white/10 px-3 py-2">Producción de contenido</span>
          <span className="rounded-full border border-white/10 px-3 py-2">Meta Ads</span>
          <span className="rounded-full border border-white/10 px-3 py-2">Generación de conversaciones</span>
        </div>
      </div>
    </section>
  );
}
