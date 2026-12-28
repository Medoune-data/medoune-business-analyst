// Lecture des contenus (analyses et projets) côté serveur, via l'API REST publique de Firestore.
// Pas de SDK : léger, mis en cache (10 min), et sans connexion qui bloque le build.
import { firebaseConfig } from "./firebase-config";

export const SITE_URL = "https://medoune-business-analyst.vercel.app";
const BASE = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/projects`;
const REVALIDATE = 600;

export type Entry = {
  id: string;
  type: string; // "analyse" ou "projet"
  title: string;
  category: string;
  description: string;
  content: string;
  coverUrl: string;
  status: string; // "Déployé", "En cours" ou "Beta" (brouillon)
  tech: string;
  analysisNote: string;
  fileUrl: string;
  createdAt: Date | null;
  updatedAt: Date | null;
};

/* eslint-disable @typescript-eslint/no-explicit-any */
function decode(v: any): any {
  if (v == null) return null;
  if ("stringValue" in v) return v.stringValue;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return v.doubleValue;
  if ("booleanValue" in v) return v.booleanValue;
  if ("timestampValue" in v) return new Date(v.timestampValue);
  if ("arrayValue" in v) return (v.arrayValue.values ?? []).map(decode);
  if ("mapValue" in v) return Object.fromEntries(Object.entries(v.mapValue.fields ?? {}).map(([k, x]) => [k, decode(x)]));
  return null;
}

function toEntry(d: any): Entry {
  const f: any = Object.fromEntries(Object.entries(d.fields ?? {}).map(([k, v]) => [k, decode(v)]));
  const s = (x: unknown) => (typeof x === "string" ? x : "");
  return {
    id: String(d.name).split("/").pop() as string,
    type: s(f.type) || "projet", // sans champ "type", c'est un projet (comme avant)
    title: s(f.title),
    category: s(f.category),
    description: s(f.description),
    content: s(f.content),
    coverUrl: s(f.coverUrl),
    status: s(f.status),
    tech: s(f.tech),
    analysisNote: s(f.analysisNote),
    fileUrl: s(f.fileUrl),
    createdAt: f.createdAt instanceof Date ? f.createdAt : null,
    updatedAt: d.updateTime ? new Date(d.updateTime) : null,
  };
}

export const isPublished = (e: Entry) => e.status !== "Beta";

export async function getEntry(id: string): Promise<Entry | null> {
  try {
    const res = await fetch(`${BASE}/${encodeURIComponent(id)}?key=${firebaseConfig.apiKey}`, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return null;
    return toEntry(await res.json());
  } catch {
    return null;
  }
}

// Liste légère (sans le contenu) pour le sitemap
export async function listEntries(): Promise<Entry[]> {
  const out: Entry[] = [];
  let token = "";
  for (let i = 0; i < 10; i++) {
    const fields = ["type", "status", "title", "createdAt"].map((f) => `&mask.fieldPaths=${f}`).join("");
    const url = `${BASE}?pageSize=200&key=${firebaseConfig.apiKey}${fields}${token ? `&pageToken=${encodeURIComponent(token)}` : ""}`;
    const res = await fetch(url, { next: { revalidate: REVALIDATE } });
    if (!res.ok) break;
    const json = await res.json();
    out.push(...(json.documents ?? []).map(toEntry));
    token = json.nextPageToken ?? "";
    if (!token) break;
  }
  return out;
}
