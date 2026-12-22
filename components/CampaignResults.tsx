import Image from "next/image";

const clientCampaigns = [
  { client: "Paola Miguitama", image: "/images/resultados/paola-miguitama.jpg", result: "178 conversaciones por WhatsApp", cost: "USD 0,21 por conversación" },
  { client: "Muebles La Libertad", image: "/images/resultados/muebles-la-libertad.jpg", result: "120 conversaciones por WhatsApp", cost: "USD 0,25 por conversación" },
  { client: "Muebles Ideal Montecristi", image: "/images/resultados/muebles-ideal-montecristi.jpg", result: "107 conversaciones por WhatsApp", cost: "USD 0,24 por conversación" },
];

const otherResults = [
  { value: "161", label: "conversaciones a USD 0,11 cada una" },
  { value: "78", label: "conversaciones a USD 0,10 cada una" },
  { value: "23", label: "clientes potenciales por formulario a USD 0,66" },
  { value: "242", label: "visitas a la web a USD 0,02 cada una" },
];

export default function CampaignResults() {
  return (
    <section id="resultados" className="relative overflow-hidden border-y border-white/10 bg-[#07101a] py-24 sm:py-28">
      <div className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full border border-lime-300/[0.08]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-lime-300/90">Resultados reales</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">Campañas que llenan el WhatsApp de clientes reales.</h2>
          <p className="mt-5 text-base leading-7 text-slate-400 sm:text-lg">Resultados tomados de nuestro administrador de anuncios de Meta, en campañas que manejamos para clientes de AdVibe.</p>
        </div>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {clientCampaigns.map((item) => (
            <article key={item.client} className="flex flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-lime-300/40">
              <div className="relative aspect-[2/1] border-b border-white/10 bg-[#0b141c]">
                <Image src={item.image} alt={`Resultado de campaña de Meta Ads para ${item.client}`} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-contain p-3" />
              </div>
              <div className="p-7">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-lime-300/80">{item.client}</p>
                <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-white">{item.result}</p>
                <p className="mt-2 text-sm text-slate-400">{item.cost}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {otherResults.map((item) => (
            <div key={item.label} className="bg-[#050a12] p-7">
              <p className="text-4xl font-bold tracking-[-0.06em] text-lime-300">{item.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{item.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 text-xs leading-6 text-slate-500">Otras campañas de nuestros clientes. Cada resultado depende del negocio, la oferta y el presupuesto.</p>
      </div>
    </section>
  );
}
