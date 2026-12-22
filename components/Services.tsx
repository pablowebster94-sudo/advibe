const groups = [
  {
    eyebrow: "Implementación",
    title: "Arranque de Captación",
    description: "Dejamos lista la base para que tu negocio empiece a captar clientes con anuncios y WhatsApp.",
    items: ["INFORMACIÓN FALTANTE: qué incluye exactamente"],
    price: "USD 390",
    per: "",
    missing: true,
    whatsapp: "Hola, quiero información del Arranque de Captación de AdVibe.",
  },
  {
    eyebrow: "Automatización",
    title: "AdVibe WhatsApp Assistant",
    description: "Menús y respuestas automáticas en tu WhatsApp para que ningún cliente se quede esperando.",
    items: ["Menús de opciones para tus clientes", "Respuestas automáticas a preguntas frecuentes", "INFORMACIÓN FALTANTE: precio y qué incluye"],
    price: "Por definir",
    per: "",
    missing: true,
    whatsapp: "Hola, quiero información del asistente de WhatsApp de AdVibe.",
  },
  {
    eyebrow: "Gestión mensual",
    title: "Planes de redes y contenido",
    description: "Diseños, reels, historias, community management y reportes para que tu marca publique con estrategia.",
    items: ["Inicial, Crecimiento y Profesional", "Facebook, Instagram y TikTok", "Gestión de campañas Meta Ads desde el plan Crecimiento"],
    price: "Desde USD 99",
    per: "/mes",
    missing: false,
    whatsapp: "Hola, quiero información de los planes de redes de AdVibe.",
  },
  {
    eyebrow: "Solución empresarial",
    title: "Sistema Integral",
    description: "Contenido, Meta Ads, web y automatización trabajando juntos, con seguimiento cercano.",
    items: ["Para empresas que quieren todo en un mismo sistema", "INFORMACIÓN FALTANTE: entregables del plan"],
    price: "USD 690",
    per: "/mes",
    missing: true,
    featured: true,
    whatsapp: "Hola, quiero información del Sistema Integral de AdVibe.",
  },
];

export default function Services() {
  return (
    <section id="servicios" className="relative bg-[#05070a] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-lime-300/90">Cómo te ayudamos</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
            Cuatro formas de trabajar juntos, según la etapa de tu negocio.
          </h2>
          <p className="mt-5 text-base leading-7 text-slate-400 sm:text-lg">
            Todo empieza con un diagnóstico. Después eliges la línea que te hace falta para captar más clientes.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {groups.map((group, index) => (
            <article key={group.title} className={`group relative flex flex-col rounded-[1.75rem] border p-8 transition duration-300 hover:-translate-y-1 sm:p-9 ${group.featured ? "border-lime-300/50 bg-[#0b171e] shadow-[0_24px_80px_-40px_rgba(120,217,79,.28)]" : "border-white/10 bg-white/[0.03] hover:border-lime-300/40"}`}>
              {group.featured && <span className="absolute right-5 top-5 rounded-full bg-lime-300 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#07101a]">Premium</span>}
              <div className="flex items-center justify-between">
                <span className="text-3xl font-semibold tracking-[-0.06em] text-lime-300">0{index + 1}</span>
                {!group.featured && <span className="h-px w-16 bg-lime-300/40" />}
              </div>
              <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.24em] text-lime-300/80">{group.eyebrow}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">{group.title}</h3>
              <p className="mt-4 min-h-24 text-sm leading-7 text-slate-300">{group.description}</p>
              <div className="mt-6 flex items-end gap-2">
                <span className="text-4xl font-bold tracking-[-0.06em] text-white">{group.price}</span>
                {group.per && <span className="pb-1.5 text-sm text-slate-500">{group.per}</span>}
              </div>
              <ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6">
                {group.items.map((item) => (
                  <li key={item} className={`flex items-start gap-3 text-sm leading-6 ${item.startsWith("INFORMACIÓN FALTANTE") ? "rounded-lg border border-amber-300/40 bg-amber-300/10 px-3 py-2 text-amber-200" : "text-slate-400"}`}>
                    {!item.startsWith("INFORMACIÓN FALTANTE") && <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-300" />}
                    {item}
                  </li>
                ))}
              </ul>
              <a href={`https://wa.me/593984966335?text=${encodeURIComponent(group.whatsapp)}`} target="_blank" rel="noreferrer" className="mt-9 inline-flex w-fit items-center text-sm font-semibold text-lime-300 transition hover:text-lime-200">
                Me interesa <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
              </a>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 rounded-2xl border border-lime-300/15 bg-lime-300/[0.04] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-white">¿Buscas un video o un proyecto puntual?</p>
            <p className="mt-1 text-sm leading-6 text-slate-400">Videos por proyecto, transmisiones en vivo, aplicaciones y proyectos especiales se cotizan según lo que necesites. Precios en USD sin IVA; la pauta de Meta Ads la paga el cliente.</p>
          </div>
          <a href={`https://wa.me/593984966335?text=${encodeURIComponent("Hola, quiero conversar sobre un proyecto especial con AdVibe.")}`} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-full bg-lime-400 px-5 py-3 text-sm font-semibold text-[#07101a] transition hover:bg-lime-300">Cuéntanos tu idea ↗</a>
        </div>
      </div>
    </section>
  );
}
