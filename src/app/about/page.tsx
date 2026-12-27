import Link from "next/link";
import WordRotatorAbout from "@/components/WordRotatorAbout";
import BrandSeal from "@/components/BrandSeal";
import SplitText from "@/components/SplitText";
import Counter from "@/components/Counter";
import HeroPhoto from "@/components/HeroPhoto";
import ScrollFillText from "@/components/ScrollFillText";
import PillarList from "@/components/PillarList";
import TiltCard from "@/components/TiltCard";

const STATS = [
  { value: 100, suffix: "+", pad: 0, label: "professionnels et étudiants formés" },
  { value: 2, suffix: "", pad: 2, label: "écosystèmes SaaS conçus" },
  { value: 4, suffix: "", pad: 2, label: "domaines d'expertise" },
];

const PRINCIPLES = [
  { title: "Discipline > Motivation", desc: "La constance d'un système bien conçu battra toujours l'intensité d'un instant. Je bâtis pour la résilience." },
  { title: "Donnée > Intuition", desc: "Dans un marché en croissance, l'intuition est un risque. L'analyse empirique est une protection." },
  { title: "Souveraineté des flux", desc: "Chaque PME doit posséder et comprendre ses données pour rester maître de sa propre croissance." },
];

const EXPERTISE = [
  { title: "Stratégie de revenus", desc: "Segmentation RFM, analyse du taux d'attrition (churn) et optimisation de la rentabilité client (CLV)." },
  { title: "Business intelligence", desc: "Transformation de données brutes (SQL) en tableaux de bord décisionnels interactifs sur Looker Studio." },
  { title: "Analyse économique", desc: "Modélisation économétrique et expertise sur l'impact financier du Mobile Money dans les marchés émergents." },
  { title: "Analyse de données (R et SQL)", desc: "Extraction, nettoyage et analyse statistique de jeux de données complexes pour orienter les décisions business." },
];

const PROJECTS = [
  { name: "EVALIS Corp", href: "https://evalis-corp.web.app/", desc: "Digitaliser la gestion des PME via l'IA et une architecture PWA offline-first, adaptée au terrain ivoirien." },
  { name: "ADN", href: "https://adn-community.vercel.app/", desc: "African Data Network : une communauté et une académie pour former la prochaine génération d'analystes data en Afrique." },
];

const TOOLS = ["SQL", "Revenue Modeling", "Power BI", "Looker Studio", "RStudio", "Économétrie"];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-paper text-ink">
      {/* ─── HERO ─────────────────────────────────────────────────────── */}
      <section
        className="relative bg-night px-6 pb-24 pt-32 text-paper lg:px-24"
        style={{
          backgroundImage:
            "radial-gradient(50% 50% at 80% 40%, rgba(242,140,40,0.14), transparent 70%), radial-gradient(45% 45% at 0% 100%, rgba(51,80,62,0.5), transparent 70%)",
        }}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-10 flex items-center gap-4 animate-fade-in">
              <span className="h-px w-10 bg-sun" />
              <p className="text-sm text-paper/70">Économiste, stratégie de croissance pour PME, data</p>
            </div>

            <h1 className="mb-10 font-serif text-5xl font-medium leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
              <SplitText text="L'Analyste" delay={0.15} />
              <br />
              <span className="block min-h-[2.1em] sm:min-h-0">
                <WordRotatorAbout />
              </span>
            </h1>

            <p className="mb-6 max-w-xl border-l border-paper/20 pl-8 text-xl font-light italic leading-relaxed text-paper/80 md:text-2xl">
              « Je ne me contente pas de lire les chiffres. Je les fais parler pour bâtir des systèmes qui structurent l'économie réelle. »
            </p>
            <p className="pl-8 text-base font-semibold text-sun">Expert en croissance d'entreprise pour PME, par la donnée</p>
          </div>

          <div className="relative mx-auto w-full max-w-sm lg:col-span-5">
            <HeroPhoto />
            <div className="absolute -bottom-6 -left-6 hidden border border-paper/15 bg-night p-3 text-sun md:block">
              <BrandSeal className="h-16 w-16" />
            </div>
          </div>
        </div>
      </section>

      {/* ─── CHIFFRES ─────────────────────────────────────────────────── */}
      <section className="border-b border-line px-6 py-20 lg:px-24">
        <dl className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-serif text-6xl italic text-ink">
                <Counter value={s.value} suffix={s.suffix} pad={s.pad} />
              </dd>
              <p className="mt-2 text-sm text-ink-soft">{s.label}</p>
            </div>
          ))}
        </dl>
      </section>

      {/* ─── PARCOURS : le premier paragraphe s'allume au scroll ──────── */}
      <section className="px-6 py-32 lg:px-24">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
          <div className="self-start lg:sticky lg:top-32 lg:col-span-4">
            <h2 className="font-serif text-4xl italic leading-tight text-ink md:text-5xl">
              Naviguer entre <br /> donnée et réalité.
            </h2>
          </div>
          <div className="space-y-12 lg:col-span-8">
            <ScrollFillText
              text="Basé à Yamoussoukro, j'accompagne les PME et entrepreneurs ivoiriens dans leur croissance en transformant leurs données en décisions concrètes. Mon approche fusionne la rigueur de l'économie et la puissance technologique pour transformer l'informel en succès mesurables."
              className="font-serif text-2xl leading-snug text-ink md:text-3xl"
            />
            <p className="border-l-2 border-gold py-2 pl-8 text-lg font-medium leading-relaxed text-ink md:text-xl">
              En tant que fondateur, j'ai conçu <strong>Evalis Corp</strong> pour injecter l'IA au cœur des PME ivoiriennes, et{" "}
              <strong>ADN (African Data Network)</strong> pour former la prochaine génération d'analystes africains.
            </p>
            <p className="text-lg font-light leading-relaxed text-ink-soft md:text-xl">
              Ma spécialisation en <strong className="font-semibold text-ink">Customer et Revenue Strategy</strong> me permet de modéliser le churn,
              d'optimiser la rentabilité (CLV) et de sécuriser chaque flux financier pour rendre la croissance de mes partenaires indiscutable.
            </p>
          </div>
        </div>
      </section>

      {/* ─── PRINCIPES : le fil doré se remplit au scroll ─────────────── */}
      <section className="bg-paper-deep px-6 py-32 lg:px-24">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
          <div className="self-start lg:sticky lg:top-32 lg:col-span-5">
            <h2 className="font-serif text-4xl italic leading-tight md:text-5xl">Mes principes directeurs.</h2>
          </div>
          <div className="lg:col-span-7">
            <PillarList pillars={PRINCIPLES} />
          </div>
        </div>
      </section>

      {/* ─── EXPERTISE : cartes inclinables ───────────────────────────── */}
      <section className="px-6 py-32 lg:px-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-serif text-4xl leading-tight text-ink md:text-5xl">Un arsenal au service de la croissance.</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:col-span-8" style={{ perspective: "1200px" }}>
            {EXPERTISE.map((c) => (
              <TiltCard key={c.title} tone="light" className="min-h-[220px] border border-line bg-paper p-8 transition-colors hover:border-gold">
                <h3 className="mb-4 font-serif text-2xl text-ink">{c.title}</h3>
                <p className="font-light leading-relaxed text-ink-soft">{c.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ÉCOSYSTÈMES ──────────────────────────────────────────────── */}
      <section className="bg-ink px-6 py-32 text-paper lg:px-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-16 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">Les écosystèmes que j'ai bâtis.</h2>
          <div className="grid gap-6 md:grid-cols-2" style={{ perspective: "1200px" }}>
            {PROJECTS.map((p) => (
              <TiltCard key={p.name} href={p.href} className="min-h-[300px] border border-paper/15 bg-paper/[0.04] p-10 transition-colors hover:border-sun/60">
                <h3 className="mb-6 font-serif text-5xl italic">{p.name}</h3>
                <div>
                  <p className="mb-6 max-w-md font-light leading-relaxed text-paper/80">{p.desc}</p>
                  <span className="text-sm font-semibold text-sun">Visiter le site</span>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── OUTILS : bandeau défilant ────────────────────────────────── */}
      <section className="py-24">
        <div className="marquee" aria-label={`Outils : ${TOOLS.join(", ")}`}>
          <div className="marquee-track" aria-hidden>
            {[...TOOLS, ...TOOLS].map((t, i) => (
              <span key={i} className="mr-16 font-serif text-4xl italic text-ink/40 transition-colors hover:text-gold md:text-6xl">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT ──────────────────────────────────────────────────── */}
      <section
        className="flex min-h-[80vh] flex-col items-center justify-center bg-night px-6 text-center text-paper"
        style={{ backgroundImage: "radial-gradient(50% 60% at 50% 100%, rgba(242,140,40,0.2), transparent 70%)" }}
      >
        <h2 className="mb-12 font-serif text-5xl leading-tight md:text-8xl">
          Bâtissons une <br />
          <span className="font-light italic text-paper/70">croissance durable.</span>
        </h2>
        <div className="flex flex-col gap-4 md:flex-row">
          <Link
            href="https://calendly.com/medoune-camara/consultation-strategique-data-coaching"
            target="_blank"
            className="bg-sun px-10 py-4 text-sm font-semibold text-night transition-colors hover:bg-paper"
          >
            Réserver une session stratégique
          </Link>
          <Link
            href="/blog"
            className="border border-paper/30 px-10 py-4 text-sm font-semibold text-paper transition-colors hover:border-sun hover:text-sun"
          >
            Voir mes analyses
          </Link>
        </div>
        <p className="mt-24 text-sm text-paper/50">Medoune Camara, Yamoussoukro, 2026</p>
      </section>
    </main>
  );
}
