import EventButton from "@/components/EventButton";

// Líneas de captación y automatización, separadas de los planes de redes.
// Sin precios públicos: se cotizan después del diagnóstico gratuito.
const solutions = [
  {
    tag: "Implementación",
    name: "Arranque de Captación",
    audience: "Para negocios que quieren empezar a captar clientes con orden.",
    includes: [
      "Diagnóstico de tu publicidad, redes y WhatsApp",
      "WhatsApp Business organizado para vender",
      "Sesión de producción en tu negocio",
      "Campaña de mensajes en Meta Ads",
      "Informe final con los próximos pasos",
    ],
  },
  {
    tag: "Automatización",
    name: "AdVibe WhatsApp Assistant",
    audience: "Para negocios que reciben muchos mensajes o los pierden fuera de horario.",
    includes: [
      "Respuestas automáticas con menús",
      "Catálogo de productos dentro del chat",
      "Respuestas a las preguntas frecuentes",
      "Registro de cada interesado en una hoja",
      "Pruebas y capacitación a tu equipo",
    ],
  },
  {
    tag: "Solución empresarial",
    name: "Sistema Integral AdVibe",
    audience: "Para empresas que invierten en publicidad y quieren medir cuántos clientes les deja.",
    featured: true,
    includes: [
      "Estrategia comercial y calendario de campañas",
      "Anuncios producidos en tu negocio",
      "Campañas de Meta Ads optimizadas",
      "AdVibe WhatsApp Assistant incluido",
      "Seguimiento de cada prospecto y reunión de resultados",
    ],
  },
];

export default function Solutions() {
  return (
    <section id="soluciones" className="relative overflow-hidden bg-[#05070a] py-24 text-white sm:py-28">
      <div className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full border border-lime-300/[0.08]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-lime-300/90">Soluciones de captación</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">Del anuncio a tu WhatsApp, y de ahí a la venta.</h2>
          <p className="mt-5 text-base leading-7 text-slate-400 sm:text-lg">
            No vendemos publicaciones sueltas. Armamos el sistema para que tu negocio capte, atienda y haga seguimiento a cada cliente potencial.
          </p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {solutions.map((item) => (
            <article
              key={item.name}
              className={`relative flex flex-col rounded-[1.75rem] border p-7 transition duration-300 hover:-translate-y-1 sm:p-8 ${item.featured ? "border-lime-300/50 bg-[#0b171e] shadow-[0_24px_80px_-40px_rgba(120,217,79,.28)]" : "border-white/10 bg-white/[0.03] hover:border-lime-300/30"}`}
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-lime-300/80">{item.tag}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">{item.name}</h3>
              <p className="mt-3 min-h-12 text-sm leading-6 text-slate-400">{item.audience}</p>
              <ul className="mt-6 flex-1 space-y-4 border-t border-white/10 pt-6">
                {item.includes.map((detail) => (
                  <li key={detail} className="flex gap-3 text-sm leading-6 text-slate-300">
                    <span className="font-bold text-lime-300">✓</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 text-xs text-slate-500">Propuesta a medida después del diagnóstico.</p>
              <EventButton
                href="/diagnostico"
                eventName="solutions_diagnostic_cta"
                eventParams={{ source: "solutions", solution: item.name }}
                className={`mt-4 inline-flex items-center justify-center rounded-full px-5 py-4 text-sm font-semibold transition hover:-translate-y-0.5 ${item.featured ? "bg-lime-400 text-[#07101a] hover:bg-lime-300" : "border border-white/15 bg-white/[0.04] text-white hover:border-lime-300/50 hover:text-lime-300"}`}
              >
                Solicitar diagnóstico gratuito <span className="ml-2">↗</span>
              </EventButton>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
