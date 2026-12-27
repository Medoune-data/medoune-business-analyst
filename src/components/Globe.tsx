"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { LAND_MASK, MASK_H, MASK_W } from "@/lib/landMask";

// Villes reliées à Abidjan : le réseau de la communauté (lat, lon)
const HUB = { lat: 5.36, lon: -4.0 };
const CITIES = [
  { lat: 14.7, lon: -17.5 }, // Dakar
  { lat: 6.5, lon: 3.4 }, // Lagos
  { lat: 5.6, lon: -0.2 }, // Accra
  { lat: 33.6, lon: -7.6 }, // Casablanca
  { lat: 30.0, lon: 31.2 }, // Le Caire
  { lat: -1.3, lon: 36.8 }, // Nairobi
  { lat: -4.3, lon: 15.3 }, // Kinshasa
  { lat: -26.2, lon: 28.0 }, // Johannesburg
  { lat: 48.9, lon: 2.35 }, // Paris
];

function ll(lat: number, lon: number, r = 1) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const th = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
}

export default function Globe() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return; // pas de WebGL : le fond dégradé du hero suffit
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 20);
    camera.position.z = 3.6;
    const globe = new THREE.Group();
    scene.add(globe);

    // Corps sombre qui masque l'arrière du globe
    globe.add(new THREE.Mesh(new THREE.SphereGeometry(0.985, 48, 48), new THREE.MeshBasicMaterial({ color: 0x0b1328 })));

    // Continents en points (Afrique en orange, le reste en bleu discret)
    const bin = atob(LAND_MASK);
    const mask = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) mask[i] = bin.charCodeAt(i);
    const isLand = (lat: number, lon: number) => {
      const r = Math.min(MASK_H - 1, Math.floor(((90 - lat) / 180) * MASK_H));
      const c = Math.min(MASK_W - 1, Math.floor(((lon + 180) / 360) * MASK_W));
      const i = r * MASK_W + c;
      return (mask[i >> 3] >> (7 - (i & 7))) & 1;
    };
    const N = 16000;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const pos: number[] = [];
    const col: number[] = [];
    const sun = new THREE.Color(0xf28c28);
    const dim = new THREE.Color(0x5d74a8);
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const lat = (Math.asin(y) * 180) / Math.PI;
      const lon = ((((golden * i * 180) / Math.PI) % 360) + 360) % 360 - 180;
      if (!isLand(lat, lon)) continue;
      const v = ll(lat, lon);
      pos.push(v.x, v.y, v.z);
      const africa = lat > -36 && lat < 37 && lon > -19 && lon < 52 && !(lon > 34 && lat > 12);
      const c = africa ? sun : dim;
      col.push(c.r, c.g, c.b);
    }
    const dot = document.createElement("canvas");
    dot.width = dot.height = 32;
    const ctx = dot.getContext("2d");
    if (ctx) {
      ctx.beginPath();
      ctx.arc(16, 16, 14, 0, Math.PI * 2);
      ctx.fillStyle = "#fff";
      ctx.fill();
    }
    const dotTex = new THREE.CanvasTexture(dot);
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    pg.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    globe.add(
      new THREE.Points(
        pg,
        new THREE.PointsMaterial({ size: 0.017, vertexColors: true, map: dotTex, alphaTest: 0.4, transparent: true, opacity: 0.95 }),
      ),
    );

    // Halo lumineux autour du globe
    scene.add(
      new THREE.Mesh(
        new THREE.SphereGeometry(1.14, 48, 48),
        new THREE.ShaderMaterial({
          side: THREE.BackSide,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          vertexShader: "varying vec3 vN; void main(){ vN=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
          fragmentShader:
            "varying vec3 vN; void main(){ float i=pow(max(0.0,0.72-dot(vN,vec3(0.0,0.0,1.0))),3.0); gl_FragColor=vec4(0.95,0.55,0.16,1.0)*i*0.9; }",
        }),
      ),
    );

    // Arcs depuis Abidjan + marqueurs de villes
    const hub = ll(HUB.lat, HUB.lon);
    const arcs = CITIES.map((c, i) => {
      const b = ll(c.lat, c.lon);
      const mid = hub.clone().add(b).normalize().multiplyScalar(1 + hub.distanceTo(b) * 0.28);
      const pts = new THREE.QuadraticBezierCurve3(hub, mid, b).getPoints(60);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      geo.setDrawRange(0, 0);
      const mat = new THREE.LineBasicMaterial({ color: 0xf2b04a, transparent: true, opacity: 0 });
      globe.add(new THREE.Line(geo, mat));
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffd9a0 }));
      m.position.copy(ll(c.lat, c.lon, 1.005));
      globe.add(m);
      return { geo, mat, i };
    });
    const hubDot = new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    hubDot.position.copy(ll(HUB.lat, HUB.lon, 1.005));
    globe.add(hubDot);
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(0.03, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xf28c28, transparent: true, opacity: 0.6 }),
    );
    halo.position.copy(hubDot.position);
    globe.add(halo);

    const resize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);

    const mouse = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const baseY = (-(5 + 90) * Math.PI) / 180; // face à l'Afrique de l'Ouest
    const clock = new THREE.Clock();
    let raf = 0;
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const t = clock.getElapsedTime();
      cur.x += (mouse.x - cur.x) * 0.04;
      cur.y += (mouse.y - cur.y) * 0.04;
      globe.rotation.y = baseY + Math.sin(t * 0.2) * 0.45 + cur.x * 0.35;
      globe.rotation.x = 0.22 + cur.y * 0.2;
      for (const a of arcs) {
        const p = (t * 0.35 + a.i * 0.23) % 2.2;
        a.geo.setDrawRange(0, Math.floor(Math.min(p, 1) * 61));
        a.mat.opacity = p < 1 ? 0.9 : Math.max(0, 0.9 * (1 - (p - 1) / 1.2));
      }
      const k = (t * 0.8) % 1;
      halo.scale.setScalar(1 + k * 2.2);
      (halo.material as THREE.MeshBasicMaterial).opacity = 0.6 * (1 - k);
      renderer.render(scene, camera);
    };
    frame();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose();
      });
      dotTex.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={mountRef} className="h-full w-full" aria-hidden />;
}
