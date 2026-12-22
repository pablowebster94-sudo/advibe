import Image from "next/image";

const campaigns = [
  { name: "Campaña de mensajes", image: "/images/resultados/campana-mensajes-1.jpg", result: "78 conversaciones", cost: "USD 0,10" },
  { name: "Campaña de mensajes", image: "/images/resultados/campana-mensajes-2.jpg", result: "161 conversaciones", cost: "USD 0,11" },
  { name: "Campaña de mensajes", image: "/images/resultados/campana-mensajes-3.jpg", result: "127 conversaciones", cost: "USD 0,11" },
  { name: "Campaña de mensajes", image: "/images/resultados/campana-mensajes-4.jpg", result: "58 conversaciones", cost: "USD 0,12" },
  { name: "Paola Miguitama", image: "/images/resultados/paola-miguitama.jpg", result: "178 conversaciones", cost: "USD 0,21" },
  { name: "Muebles Ideal Montecristi", image: "/images/resultados/muebles-ideal-montecristi.jpg", result: "107 conversaciones", cost: "USD 0,24" },
  { name: "Muebles La Libertad", image: "/images/resultados/muebles-la-libertad.jpg", result: "120 conversaciones", cost: "USD 0,25" },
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
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-lime-300/90">Resultados reales</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">Mensajes de clientes reales desde 10 centavos.</h2>
          <p className="mt-5 text-base leading-7 text-slate-400 sm:text-lg">Resultados tomados de nuestro administrador de anuncios de Meta, en campañas que manejamos para clientes de AdVibe.</p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {campaigns.map((item) => (
            <article key={item.image} className="flex flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-lime-300/40">
              <div className="relative aspect-[4/1] border-b border-white/10 bg-[#1f2a33]">
                <Image src={item.image} alt={`Resultado de campaña de Meta Ads: ${item.result} a ${item.cost} cada una`} fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 25vw" className="object-cover" />
              </div>
              <div className="p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-lime-300/80">{item.name}</p>
                <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">{item.result}</p>
                <p className="mt-1 text-sm text-slate-400"><span className="font-semibold text-lime-300">{item.cost}</span> por conversación</p>
              </div>
            </article>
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
