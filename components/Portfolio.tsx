import Link from "next/link";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import EventButton from "@/components/EventButton";
import Reveal from "@/components/motion/Reveal";

const projects = [
  { number: "01", title: "AM Motorsport", sector: "Automotriz", work: "Contenido + Publicidad", description: "Dirección audiovisual y contenido comercial para el lanzamiento del Polaris Slingshot Roush Edition.", image: "/videos/am-mini-cooper.jpg", slug: "am-motorsport" },
  { number: "02", title: "United Kingdom English Academy", sector: "Educación", work: "Contenido + Meta Ads", description: "Creatividad y campañas para comunicar una oferta y llevar potenciales estudiantes a conversación.", image: "/videos/aa-school.jpg", slug: "uk-english-academy" },
  { number: "03", title: "Kamauto", sector: "Automotriz", work: "Fotografía + Video", description: "Contenido visual comercial para comunicar vehículos y productos con una estética consistente.", image: "/videos/kamauto.jpg", slug: "kamauto" },
  { number: "04", title: "Muebles Ideal", sector: "Retail", work: "Foto + Video + Contenido", description: "Contenido comercial para presentar producto y fortalecer la comunicación digital.", image: "/videos/muebles.jpg", slug: "muebles-ideal" },
];

export default function Portfolio() {
  return (
    <section id="portafolio" className="relative overflow-hidden bg-[#05070a] py-28 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Casos" title="Proyectos completos, de la idea al resultado." description="Una selección de proyectos reales de AdVibe. Estrategia, creatividad, contenido y performance aplicados a objetivos concretos." />

        <div className="mt-16 overflow-hidden rounded-[2rem] border border-white/10">
          {projects.map((project) => (
            <article key={project.title} className="group relative border-b border-white/10 last:border-b-0">
              <div className="grid min-h-[300px] lg:grid-cols-[92px_1.15fr_0.85fr]">
                <div className="hidden border-r border-white/10 p-7 lg:block"><span className="font-mono text-xs text-lime-300">{project.number}</span></div>
                <div className="relative overflow-hidden p-7 sm:p-10 lg:p-12">
                  <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border border-white/[0.06] transition-transform duration-700 group-hover:scale-125" />
                  <div className="pointer-events-none absolute right-12 top-14 h-32 w-32 rounded-full bg-lime-300/[0.04] blur-3xl transition-all duration-700 group-hover:bg-lime-300/[0.1]" />
                  <div className="relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden">
                    <Image src={project.image} alt={`Producción audiovisual de AdVibe para ${project.title}`} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover opacity-35 transition duration-700 group-hover:scale-105 group-hover:opacity-50" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#05070a]/95 via-[#05070a]/65 to-[#05070a]/20" />
                    <div className="relative z-10 flex items-center justify-between"><span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-300">{project.sector}</span><span className="font-mono text-xs text-white/50 lg:hidden">{project.number}</span></div>
                    <h3 className="relative z-10 mt-16 max-w-2xl text-4xl font-semibold tracking-[-0.055em] text-white transition-transform duration-500 group-hover:translate-x-1 sm:text-6xl">{project.title}</h3>
                  </div>
                </div>
                <div className="flex flex-col justify-between border-t border-white/10 bg-white/[0.025] p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
                  <div><span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-lime-300">Servicios realizados</span><p className="mt-5 text-xl font-medium leading-8 text-white sm:text-2xl">{project.work}</p><p className="mt-4 text-sm leading-7 text-slate-500">{project.description}</p></div>
                  <Link href={`/casos/${project.slug}`} className="mt-8 inline-flex w-fit items-center rounded-full border border-white/10 bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-lime-300">Ver caso <span className="ml-2">↗</span></Link>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 h-px w-0 bg-lime-300 transition-all duration-700 group-hover:w-full" />
            </article>
          ))}
        </div>


        <div className="mt-24">
          <div className="max-w-3xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-lime-300/90">Diseño y desarrollo web</p>
            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">Experiencias digitales que también hablan por tu marca.</h3>
            <p className="mt-5 text-base leading-7 text-slate-400 sm:text-lg">Estos son sitios reales desarrollados por AdVibe. Explora cada proyecto y visita su versión publicada.</p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {[
              { name: "Paola Miguitama", type: "Marca personal · Sitio web", url: "https://paolamiguitama.com", host: "paolamiguitama.com", image: "/images/webs/paola-miguitama.jpg" },
              { name: "Étika", type: "Tableros de melamina · Sitio web", url: "https://etika-rho.vercel.app", host: "etika-rho.vercel.app", image: "/images/webs/etika.jpg" },
              { name: "AM Motorsport", type: "Automotriz · Sitio web", url: "https://am-motorsport.advibeagencia.com", host: "am-motorsport.advibeagencia.com", image: "/images/webs/am-motorsport.jpg" },
              { name: "Melany González Joyería", type: "Joyería · Tienda digital", url: "https://melany-gonzalez-joyeria.vercel.app", host: "melany-gonzalez-joyeria.vercel.app", image: "/images/webs/melany-gonzalez.jpg" },
              { name: "AUREA", type: "Invitaciones digitales · Sitio web", url: "https://aurea.advibeagencia.com", host: "aurea.advibeagencia.com", image: "/images/webs/aurea.jpg" },
              { name: "G3L Handyman Solutions", type: "Servicios · EE. UU. · Demo de sitio", url: "https://g3l-handyman.vercel.app", host: "g3l-handyman.vercel.app", image: "/images/webs/g3l-handyman.jpg" },
              { name: "JC's Landscape & Masonry Design", type: "Paisajismo · EE. UU. · Demo de sitio", url: "https://jc-landscape-demo.advibeagencia.com", host: "jc-landscape-demo.advibeagencia.com", image: "/images/webs/jc-landscape.jpg" },
            ].map((site, index) => (
              <Reveal key={site.name} delay={(index % 3) * 0.1} className="flex">
              <a href={site.url} target="_blank" rel="noreferrer" className="group flex w-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.025] transition duration-500 hover:-translate-y-2 hover:border-lime-300/40 hover:shadow-[0_30px_80px_-40px_rgba(120,217,79,.35)]">
                <div className="p-4 pb-0">
                  <div className="overflow-hidden rounded-t-xl border border-b-0 border-white/10 bg-[#0d1117]">
                    <div className="flex h-8 items-center gap-1.5 border-b border-white/10 px-3">
                      <i className="h-2 w-2 rounded-full bg-[#ff5f57]" /><i className="h-2 w-2 rounded-full bg-[#febc2e]" /><i className="h-2 w-2 rounded-full bg-[#28c840]" />
                      <span className="ml-3 truncate rounded-md bg-white/[0.06] px-3 py-0.5 text-[10px] text-slate-400">{site.host}</span>
                    </div>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image src={site.image} alt={`Portada del sitio de ${site.name}, desarrollado por AdVibe`} fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover object-top transition duration-700 group-hover:scale-[1.06]" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-white/10 p-6">
                  <div><h4 className="text-lg font-semibold text-white">{site.name}</h4><p className="mt-1 text-sm text-slate-500">{site.type}</p></div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-lime-300 transition group-hover:rotate-45 group-hover:border-lime-300 group-hover:bg-lime-300 group-hover:text-slate-950">↗</span>
                </div>
              </a>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-between gap-8 text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-600"><span>AdVibe / Selected work</span><span>{projects.length} destacados</span></div>
          <EventButton href="/casos" eventName="portfolio_view_all" eventParams={{ source: "home_portfolio" }} className="inline-flex w-fit items-center rounded-full border border-white/10 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-slate-300 transition hover:border-lime-300/40 hover:text-lime-300">Ver todos los casos <span className="ml-3">→</span></EventButton>
        </div>
      </div>
    </section>
  );
}
