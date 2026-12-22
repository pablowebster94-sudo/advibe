import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import CountUp from "@/components/motion/CountUp";

const campaigns = [
  { name: "Campaña de mensajes", image: "/images/resultados/campana-mensajes-1.jpg", count: 78, cost: 0.10 },
  { name: "Campaña de mensajes", image: "/images/resultados/campana-mensajes-2.jpg", count: 161, cost: 0.11 },
  { name: "Campaña de mensajes", image: "/images/resultados/campana-mensajes-3.jpg", count: 127, cost: 0.11 },
  { name: "Campaña de mensajes", image: "/images/resultados/campana-mensajes-4.jpg", count: 58, cost: 0.12 },
  { name: "Paola Miguitama", image: "/images/resultados/paola-miguitama.jpg", count: 178, cost: 0.21 },
  { name: "Muebles Ideal Montecristi", image: "/images/resultados/muebles-ideal-montecristi.jpg", count: 107, cost: 0.24 },
  { name: "Muebles La Libertad", image: "/images/resultados/muebles-la-libertad.jpg", count: 120, cost: 0.25 },
];

const otherResults = [
  { value: "242", label: "visitas a la web a USD 0,02 cada una" },
  { value: "23", label: "clientes potenciales por formulario a USD 0,66 cada uno" },
];

export default function CampaignResults() {
  return (
    <section id="resultados" className="relative overflow-hidden border-y border-white/10 bg-[#07101a] py-24 sm:py-28">
      <div className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full border border-lime-300/[0.08]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-lime-300/90">Resultados reales</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">Mensajes de clientes reales desde 10 centavos.</h2>
          <p className="mt-5 text-base leading-7 text-slate-400 sm:text-lg">Resultados tomados de nuestro administrador de anuncios de Meta, en campañas que manejamos para clientes de AdVibe.</p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {campaigns.map((item, index) => (
            <Reveal key={item.image} delay={(index % 4) * 0.08} className="flex">
            <article className="flex w-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-2 hover:border-lime-300/40 hover:shadow-[0_30px_80px_-40px_rgba(120,217,79,.35)]">
              <div className="relative aspect-[4/1] border-b border-white/10 bg-[#1f2a33]">
                <Image src={item.image} alt={`Resultado de campaña de Meta Ads: ${item.count} conversaciones`} fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 25vw" className="object-cover" />
              </div>
              <div className="p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-lime-300/80">{item.name}</p>
                <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white"><CountUp to={item.count} /> conversaciones</p>
                <p className="mt-1 text-sm text-slate-400"><CountUp to={item.cost} decimals={2} prefix="USD " className="font-semibold text-lime-300" /> por conversación</p>
              </div>
            </article>
            </Reveal>
          ))}
          <article className="flex flex-col justify-center gap-6 rounded-[1.75rem] border border-lime-300/30 bg-lime-300/[0.04] p-6">
            {otherResults.map((item) => (
              <div key={item.label}>
                <p className="text-4xl font-bold tracking-[-0.06em] text-lime-300">{item.value}</p>
                <p className="mt-1 text-sm leading-6 text-slate-300">{item.label}</p>
              </div>
            ))}
          </article>
        </div>
        <p className="mt-5 text-xs leading-6 text-slate-500">Cada resultado depende del negocio, la oferta y el presupuesto.</p>
      </div>
    </section>
  );
}
