import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "Diagnóstico",
    short: "Entender el negocio antes de invertir.",
    description: "Revisamos oferta, público, presencia digital, campañas y seguimiento. Identificamos prioridades y oportunidades reales.",
    deliverable: "Hallazgos y prioridades",
  },
  {
    title: "Plan de acción",
    short: "Saber qué se hará y para qué.",
    description: "Definimos estrategia, canales, alcance, inversión, responsables y cómo se medirá el trabajo antes de comenzar.",
    deliverable: "Propuesta y alcance por escrito",
  },
  {
    title: "Producción e implementación",
    short: "Convertir el plan en activos y campañas.",
    description: "Creamos contenido, configuramos campañas y desarrollamos los recursos digitales acordados para el proyecto.",
    deliverable: "Entregables y calendario acordados",
  },
  {
    title: "Medición y optimización",
    short: "Tomar decisiones con datos.",
    description: "Revisamos indicadores disponibles, detectamos fricciones y proponemos ajustes según el comportamiento de la campaña y los objetivos.",
    deliverable: "Reporte y siguientes acciones",
  },
];

export default function Process() {
  return (
    <section id="proceso" className="relative overflow-hidden border-y border-white/6 py-28 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Cómo trabajamos"
          title="Sabes qué vamos a hacer, qué recibirás y cómo mediremos el avance."
          description="No empezamos publicando por publicar. Primero definimos el objetivo y el alcance; después ejecutamos y optimizamos."
        />

        <div className="mt-20 divide-y divide-white/10 border-y border-white/10">
          {steps.map((step, index) => (
            <article
              key={step.title}
              className="group relative grid gap-5 py-9 sm:grid-cols-[70px_1fr] sm:py-11 lg:grid-cols-[100px_1fr_1fr_220px] lg:items-center"
            >
              <span className="font-mono text-sm tracking-[0.2em] text-lime-300">0{index + 1}</span>
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.045em] text-white transition-transform duration-500 group-hover:translate-x-1 sm:text-3xl">{step.title}</h3>
                <p className="mt-2 text-sm font-medium text-white">{step.short}</p>
              </div>
              <p className="max-w-xl text-sm leading-6 text-slate-400">{step.description}</p>
              <div className="rounded-xl border border-lime-300/20 bg-lime-300/[0.05] px-4 py-3">
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-lime-300">Recibirás</p>
                <p className="mt-1 text-sm font-medium text-slate-200">{step.deliverable}</p>
              </div>
              <div className="absolute bottom-0 left-0 h-px w-0 bg-lime-300 transition-all duration-700 group-hover:w-full" />
            </article>
          ))}
        </div>
        <p className="mt-6 text-xs leading-6 text-slate-500">Los tiempos, entregables y responsabilidades se establecen en la propuesta de cada proyecto antes de iniciar.</p>
      </div>
    </section>
  );
}
