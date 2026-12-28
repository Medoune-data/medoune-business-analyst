"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, query } from "firebase/firestore";
import Link from "next/link";
import SplitText from "@/components/SplitText";
import TiltCard from "@/components/TiltCard";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string;
  status: string;
  type?: string;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "projects"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const projectsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Project[];
      // Les analyses vivent dans la même collection : on les garde pour /blog uniquement
      setProjects(projectsData.filter((p) => p.type !== "analyse"));
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <main className="min-h-screen bg-paper">
      {/* ─── EN-TÊTE ──────────────────────────────────────────────────── */}
      <section
        className="bg-night px-6 pb-20 pt-32 text-paper lg:px-24"
        style={{
          backgroundImage:
            "radial-gradient(50% 60% at 85% 30%, rgba(242,140,40,0.14), transparent 70%), radial-gradient(45% 50% at 0% 100%, rgba(51,80,62,0.5), transparent 70%)",
        }}
      >
        <div className="mx-auto max-w-6xl">
          <h1 className="mb-6 font-serif text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl">
            <SplitText text="Projets et initiatives." delay={0.1} />
          </h1>
          <p className="max-w-xl text-lg font-light leading-relaxed text-paper/70 animate-fade-in">
            Les outils, les analyses et les communautés que je construis pour les PME et les analystes de demain.
          </p>
        </div>
      </section>

      {/* ─── LISTE ────────────────────────────────────────────────────── */}
      <section className="px-6 py-20 lg:px-24">
        <div className="mx-auto max-w-6xl">
          {loading ? (
            <div className="flex flex-col gap-4">
              <div className="h-4 w-48 animate-pulse bg-paper-deep"></div>
              <div className="h-32 w-full animate-pulse bg-paper-deep"></div>
            </div>
          ) : projects.length === 0 ? (
            <p className="italic text-ink-soft">Aucun projet publié pour le moment.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2" style={{ perspective: "1200px" }}>
              {projects.map((project) => (
                <TiltCard
                  key={project.id}
                  tone="light"
                  className="min-h-[320px] border border-line bg-paper p-8 transition-colors hover:border-gold"
                >
                  <div>
                    <div className="mb-6 flex items-start justify-between gap-4">
                      <span className="text-sm font-semibold text-gold">{project.category}</span>
                      <span className="border border-line px-2 py-1 text-xs text-ink-soft">{project.status}</span>
                    </div>
                    <h3 className="mb-4 font-serif text-3xl text-ink">{project.title}</h3>
                    <p className="font-light italic leading-relaxed text-ink-soft">« {project.description} »</p>
                  </div>
                  <div className="mt-8 flex items-center justify-between gap-4">
                    <span className="text-sm text-ink-soft">{project.tech}</span>
                    <Link
                      href={`/projets/${project.id}`}
                      className="border-b border-ink/30 pb-1 text-sm font-semibold text-ink transition-colors hover:border-gold hover:text-gold"
                    >
                      Détails du projet
                    </Link>
                  </div>
                </TiltCard>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
