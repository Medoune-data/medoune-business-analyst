import Link from "next/link";
import WordRotator from "@/components/WordRotator";
import SplitText from "@/components/SplitText";
import Counter from "@/components/Counter";
import HeroPhoto from "@/components/HeroPhoto";
import PillarList from "@/components/PillarList";
import GlobeLoader from "@/components/GlobeLoader";
import ScrollFillText from "@/components/ScrollFillText";
import TiltCard from "@/components/TiltCard";

const STATS = [
  { value: 100, suffix: "+", pad: 0, label: "professionnels accompagnés" },
  { value: 2, suffix: "", pad: 2, label: "écosystèmes SaaS conçus" },
  { value: 4, suffix: "", pad: 2, label: "domaines d'expertise" },
];

const PILLARS = [
  { title: "Stratégie de revenus", desc: "Segmentation RFM, analyse du churn et optimisation de la valeur vie client (CLV) : savoir quels clients rapportent, lesquels partent, et pourquoi." },
  { title: "SaaS et fintech", desc: "Des outils robustes (Firebase, Next.js) qui automatisent la gestion commerciale des PME." },
  { title: "Intelligence de données", desc: "Des tableaux de bord Looker Studio pour piloter l'activité en temps réel, sans attendre la fin du mois." },
  { title: "Inclusion mobile", desc: "L'adoption du Mobile Money et l'effet de la digitalisation sur les PME, vus par l'économiste." },
];

const PROJECTS = [
  { name: "EVALIS Corp", kind: "Gestion commerciale pour PME", href: "https://evalis-corp.web.app/", desc: "Digitaliser la gestion des PME grâce à l'IA, avec une architecture pensée pour le terrain ivoirien." },
  { name: "ADN", kind: "Communauté et académie data", href: "https://adn-community.vercel.app/", desc: "African Data Network : la communauté et l'académie qui forment la prochaine génération d'analystes africains." },
];

export default function Home() {
  return (
    <main className="overflow-x-hidden bg-paper text-ink">
      {/* ─── HERO : fond nuit, globe 3D du réseau, un seul moment orchestré ── */}
      <section
        className="relative flex min-h-screen items-center overflow-hidden bg-night px-6 pb-20 pt-32 text-paper lg:px-24"
        style={{
          backgroundImage:
            "radial-gradient(55% 50% at 78% 45%, rgba(242,140,40,0.16), transparent 70%), radial-gradient(45% 45% at 5% 100%, rgba(51,80,62,0.5), transparent 70%)",
        }}
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-12">
          <div className="relative z-10 lg:col-span-7">
            <div className="mb-10 flex items-center gap-4 animate-fade-in">
              <span className="h-px w-10 bg-sun" />
              <p className="text-sm text-paper/70">
                <span className="font-semibold text-paper">Medoune Camara</span>, économiste et stratège de la croissance
              </p>
            </div>

            <h1 className="mb-8 font-serif text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl xl:text-[3.4rem]">
              <SplitText text="L'expertise pour" delay={0.15} />
              <br />
              <span className="block min-h-[2.3em] xl:min-h-0">
                <WordRotator />
              </span>
            </h1>

            <p className="mb-10 max-w-2xl text-lg font-light leading-relaxed text-paper/75 md:text-xl">
              J'aide les PME et les entrepreneurs à transformer leurs données en croissance mesurable :
              segmentation client, stratégie de revenus, écosystèmes numériques. Mes analyses et mes
              recherches, publiées ici, montrent comment j'y arrive.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="https://calendly.com/medoune-camara"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-sun px-8 py-4 text-sm font-semibold text-night transition-colors hover:bg-paper"
              >
                Discuter de votre croissance
              </Link>
              <Link
                href="/blog"
                className="border border-paper/30 px-8 py-4 text-sm font-semibold text-paper transition-colors hover:border-sun hover:text-sun"
              >
                Lire mes analyses
              </Link>
            </div>

            <dl className="mt-16 grid max-w-xl grid-cols-3 gap-6 border-t border-paper/15 pt-8">
              {STATS.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-serif text-4xl italic text-paper md:text-5xl">
                    <Counter value={s.value} suffix={s.suffix} pad={s.pad} />
                  </dd>
                  <p className="mt-1 text-sm text-paper/60">{s.label}</p>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative hidden h-[460px] md:block lg:col-span-5 lg:-mr-16 lg:h-[640px]">
            <GlobeLoader />
          </div>
        </div>
      </section>

      {/* ─── CITATION : le texte s'allume mot à mot au scroll ───────────── */}
      <section className="px-6 py-32 lg:px-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="mx-auto max-w-sm">
              <HeroPhoto />
            </div>
          </div>
          <div className="lg:col-span-8">
            <ScrollFillText
              text="Je ne me contente pas de lire les chiffres. Je les fais parler pour bâtir des systèmes qui structurent l'économie réelle."
              className="font-serif text-3xl leading-snug text-ink md:text-5xl"
            />
            <p className="mt-8 text-sm text-ink-soft">Medoune Camara, économiste et stratège de la croissance</p>
          </div>
        </div>
      </section>

      {/* ─── MÉTHODE : le fil doré se remplit au scroll ────────────────── */}
      <section className="bg-paper-deep px-6 py-32 lg:px-24">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
          <div className="self-start lg:sticky lg:top-32 lg:col-span-5">
            <h2 className="mb-6 font-serif text-4xl italic leading-tight md:text-5xl">
              Transformer la donnée en levier de croissance.
            </h2>
            <p className="mb-8 max-w-md font-light leading-relaxed text-ink-soft">
              Basé à Yamoussoukro, j'interviens sur les structures de revenus complexes pour sécuriser
              et optimiser chaque flux.
            </p>
            <Link href="/about" className="border-b border-gold/40 pb-1 text-sm font-semibold text-gold transition-colors hover:border-gold">
              En savoir plus sur moi
            </Link>
          </div>
          <div className="lg:col-span-7">
            <PillarList pillars={PILLARS} />
          </div>
        </div>
      </section>

      {/* ─── PROJETS : section sombre pour changer de rythme ───────────── */}
      <section className="bg-ink px-6 py-32 text-paper lg:px-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
            Des idées devenues des systèmes.
          </h2>
          <p className="mb-16 max-w-xl font-light leading-relaxed text-paper/70">
            Je conçois des infrastructures numériques pensées pour le terrain ivoirien, de la gestion des
            PME à la formation des analystes de demain.
          </p>

          <div className="grid gap-6 md:grid-cols-2" style={{ perspective: "1200px" }}>
            {PROJECTS.map((p) => (
              <TiltCard
                key={p.name}
                href={p.href}
                className="min-h-[340px] border border-paper/15 bg-paper/[0.04] p-10 transition-colors hover:border-sun/60"
              >
                <p className="mb-8 text-sm text-paper/60">{p.kind}</p>
                <div>
                  <h3 className="mb-4 font-serif text-5xl italic md:text-6xl">{p.name}</h3>
                  <p className="mb-6 max-w-md font-light leading-relaxed text-paper/80">{p.desc}</p>
                  <span className="text-sm font-semibold text-sun">Visiter le site</span>
                </div>
              </TiltCard>
            ))}
          </div>

          <Link
            href="/projets"
            className="mt-12 inline-block bg-paper px-8 py-4 text-sm font-semibold text-ink transition-colors hover:bg-gold hover:text-paper"
          >
            Voir tous les projets
          </Link>
        </div>
      </section>

      {/* ─── CONTACT ───────────────────────────────────────────────────── */}
      <section className="px-6 py-40 text-center lg:px-24">
        <h2 className="mb-6 font-serif text-5xl text-ink md:text-7xl">
          Un projet de données <br />
          <span className="font-light italic text-ink-soft">à discuter ?</span>
        </h2>
        <p className="mx-auto mb-12 max-w-xl text-base font-light leading-relaxed text-ink-soft">
          Analyses, conseil stratégique ou audit de données : parlons de ce qui vous ferait avancer.
        </p>
        <div className="flex flex-col justify-center gap-4 md:flex-row">
          <Link
            href="https://calendly.com/medoune-camara"
            target="_blank"
            className="bg-ink px-10 py-4 text-sm font-semibold text-paper transition-colors hover:bg-gold"
          >
            Démarrer une consultation
          </Link>
          <Link
            href="/blog"
            className="border border-ink/20 px-10 py-4 text-sm font-semibold text-ink transition-colors hover:border-gold hover:text-gold"
          >
            Lire mes analyses
          </Link>
        </div>
      </section>

      <footer className="border-t border-line px-6 py-10 text-center lg:px-24">
        <p className="text-sm text-ink-soft">© 2026 Medoune Camara, Yamoussoukro, Côte d'Ivoire</p>
      </footer>
    </main>
  );
}
