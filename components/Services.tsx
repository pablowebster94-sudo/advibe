import Reveal from "@/components/motion/Reveal";

type Group = { eyebrow: string; title: string; description: string; items: string[]; price: string; per: string; whatsapp: string; featured?: boolean; cta?: string; href?: string };

const groups: Group[] = [
  {
    eyebrow: "Implementación",
    title: "Arranque de Captación",
    description: "Dejamos lista la base para que tu negocio empiece a captar clientes con anuncios y WhatsApp.",
    items: [],
    price: "USD 390",
    per: "implementación",
    whatsapp: "Hola, quiero información del Arranque de Captación de AdVibe.",
  },
  {
    eyebrow: "Automatización",
    title: "AdVibe WhatsApp Assistant",
    description: "Menús y respuestas automáticas en tu WhatsApp para que ningún cliente se quede esperando.",
    items: ["Menús de opciones para tus clientes", "Respuestas automáticas a preguntas frecuentes"],
    price: "",
    per: "",
    cta: "Consultar",
    whatsapp: "Hola, quiero información del asistente de WhatsApp de AdVibe.",
  },
  {
    eyebrow: "Gestión mensual",
    title: "Planes de redes y contenido",
    description: "Diseños, reels, historias, community management y reportes para que tu marca publique con estrategia.",
    items: ["Inicial, Crecimiento y Profesional", "Facebook, Instagram y TikTok", "Gestión de campañas Meta Ads desde el plan Crecimiento"],
    price: "USD 99 · 180 · 280",
    per: "/mes",
    cta: "Ver planes",
    href: "#planes",
    whatsapp: "Hola, quiero información de los planes de redes de AdVibe.",
  },
  {
    eyebrow: "Solución empresarial",
    title: "Sistema Integral",
    description: "Contenido, Meta Ads, web y automatización trabajando juntos, con seguimiento cercano.",
    items: ["Para empresas que quieren todo en un mismo sistema"],
    price: "",
    per: "",
    cta: "Agendar una llamada",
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
            <Reveal key={group.title} delay={index * 0.1} className="flex">
            <article className={`group relative flex w-full flex-col rounded-[1.75rem] border p-8 transition duration-300 hover:-translate-y-2 hover:shadow-[0_30px_80px_-40px_rgba(120,217,79,.35)] sm:p-9 ${group.featured ? "border-lime-300/50 bg-[#0b171e] shadow-[0_24px_80px_-40px_rgba(120,217,79,.28)]" : "border-white/10 bg-white/[0.03] hover:border-lime-300/40"}`}>
              {group.featured && <span className="absolute right-5 top-5 rounded-full bg-lime-300 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#07101a]">Premium</span>}
              <div className="flex items-center justify-between">
                <span className="text-3xl font-semibold tracking-[-0.06em] text-lime-300">0{index + 1}</span>
                {!group.featured && <span className="h-px w-16 bg-lime-300/40" />}
              </div>
              <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.24em] text-lime-300/80">{group.eyebrow}</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">{group.title}</h3>
              <p className="mt-4 min-h-24 text-sm leading-7 text-slate-300">{group.description}</p>
              {group.price && (
                <div className="mt-6 flex items-end gap-2">
                  <span className={`${group.price.length > 10 ? "text-2xl" : "text-4xl"} font-bold tracking-[-0.06em] text-white`}>{group.price}</span>
                  {group.per && <span className="pb-1.5 text-sm text-slate-500">{group.per}</span>}
                </div>
              )}
              {group.items.length === 0 ? <div className="flex-1" /> : <ul className="mt-6 flex-1 space-y-3 border-t border-white/10 pt-6">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-400">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-300" />
                    {item}
                  </li>
                ))}
              </ul>}
              <a href={group.href ?? `https://wa.me/593984966335?text=${encodeURIComponent(group.whatsapp)}`} target={group.href ? undefined : "_blank"} rel="noreferrer" className={`mt-9 inline-flex w-fit items-center rounded-full px-5 py-3 text-sm font-semibold transition ${group.featured ? "bg-lime-400 text-[#07101a] hover:bg-lime-300" : "border border-white/15 text-lime-300 hover:border-lime-300/60 hover:text-lime-200"}`}>
                {group.cta ?? "Me interesa"} <span className="ml-2 transition-transform group-hover:translate-x-1">→</span>
              </a>
            </article>
            </Reveal>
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
