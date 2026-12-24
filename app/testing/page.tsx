"use client";

/**
 * Batam Campus Expo 2026 - versi laut 3D
 * Taruh sebagai app/page.tsx (Next.js App Router).
 * Dependensi: npm install three && npm install -D @types/three
 */

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent as RPointerEvent, ReactNode } from "react";
import * as THREE from "three";

/* ========= konfigurasi (ubah di sini) ========= */
const COUNTDOWN_TARGET = "2027-01-24T09:00:00+07:00";
const GALLERY_IMAGES = ["DSC06605", "IMG_0396", "IMG_0343", "IMG_0414"];
const IMAGE_BASE = "https://batamcampusexpo.com/public/";
const RING_RADIUS = 330;

const STATS = [
  { n: 1500, label: "Total partisipan" },
  { n: 25, label: "Kampus dan universitas" },
  { n: 12, label: "Acara terselenggara" },
];

const QUOTES = [
  { text: "Gacorrr lah pokok nya.", by: "Adi Pratama, pelajar" },
  {
    text: "Terima kasih Batam Campus Expo, akhirnya aku bisa menentukan kampus dan jurusan yang relate sama aku.",
    by: "Sarah Wijaya, pelajar",
  },
  {
    text: "Seru banget, bisa ketemu kakak-kakak yang berpengalaman dan sharing bareng.",
    by: "Rizky Fadillah, pelajar",
  },
];

/* ========= ikon ========= */
const Svg = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

const HIGHLIGHTS: { icon: ReactNode; title: string; text: string }[] = [
  {
    icon: (
      <Svg>
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <path d="M12 19v3" />
      </Svg>
    ),
    title: "Inspiring Talks",
    text: "Keynote dari berbagai mahasiswa yang berbagi pengalaman dan wawasan.",
  },
  {
    icon: (
      <Svg>
        <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      </Svg>
    ),
    title: "Sambutan",
    text: "Sambutan dari orang-orang hebat di Batam.",
  },
  {
    icon: (
      <Svg>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </Svg>
    ),
    title: "Game dan Booth",
    text: "Game dan booth seru dari Batam Campus Expo.",
  },
  {
    icon: (
      <Svg>
        <circle cx="13.5" cy="6.5" r=".6" />
        <circle cx="17.5" cy="10.5" r=".6" />
        <circle cx="8.5" cy="7.5" r=".6" />
        <circle cx="6.5" cy="12.5" r=".6" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.5-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6Z" />
      </Svg>
    ),
    title: "Acara lainnya",
    text: "Rangkaian acara menarik lain yang diadakan selama expo.",
  },
];

/* ========= komponen kecil ========= */
function Tilt({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5;
    const y = (e.clientY - b.top) / b.height - 0.5;
    el.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 22}deg) translateZ(14px)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <div
      ref={ref}
      className={className}
      onPointerMove={move}
      onPointerLeave={leave}
    >
      {children}
    </div>
  );
}

function Counter({ n }: { n: number }) {
  const ref = useRef<HTMLElement>(null);
  const [val, setVal] = useState("0");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const k = Math.min((t - t0) / 1600, 1);
          const v = Math.round(n * (1 - Math.pow(1 - k, 3)));
          setVal(v.toLocaleString("id-ID") + (k === 1 ? "+" : ""));
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [n]);

  return <b ref={ref}>{val}</b>;
}

/* ========= halaman ========= */
export default function Page() {
  const seaRef = useRef<HTMLCanvasElement>(null);
  const bubbleRef = useRef<HTMLCanvasElement>(null);
  const heroInRef = useRef<HTMLDivElement>(null);
  const swipeStart = useRef<number | null>(null);

  const [idx, setIdx] = useState(0);
  const [time, setTime] = useState(["00", "00", "00", "00"]);
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  /* ---- laut 3D ---- */
  useEffect(() => {
    const cv = seaRef.current;
    if (!cv) return;

    const renderer = new THREE.WebGLRenderer({
      canvas: cv,
      alpha: true,
      antialias: true,
    });
    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x2a7fa0, 18, 70);

    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
    camera.position.set(0, 5, 22);
    camera.lookAt(0, 2, -20);

    const geo = new THREE.PlaneGeometry(140, 110, 110, 90);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshPhongMaterial({
      color: 0x0a6f94,
      emissive: 0x04304a,
      specular: 0xffd9a0,
      shininess: 90,
      flatShading: true,
    });
    const sea = new THREE.Mesh(geo, mat);
    sea.position.set(0, 0, -20);
    scene.add(sea);

    const sunLight = new THREE.DirectionalLight(0xffc48a, 1.3);
    sunLight.position.set(0, 20, -60);
    scene.add(sunLight);
    scene.add(new THREE.AmbientLight(0x5aa9c9, 0.7));

    const pos = geo.attributes.position as THREE.BufferAttribute;
    const base: [number, number][] = [];
    for (let i = 0; i < pos.count; i++) base.push([pos.getX(i), pos.getZ(i)]);

    /* perahu */
    const boat = new THREE.Group();
    const hull = new THREE.Mesh(
      new THREE.BoxGeometry(2.4, 0.6, 1),
      new THREE.MeshPhongMaterial({ color: 0xff7a6b, flatShading: true })
    );
    const mast = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 2.4),
      new THREE.MeshPhongMaterial({ color: 0xffffff })
    );
    mast.position.y = 1.3;
    const sail = new THREE.Mesh(
      new THREE.ConeGeometry(0.9, 2, 3),
      new THREE.MeshPhongMaterial({ color: 0xffffff, flatShading: true })
    );
    sail.position.set(0.3, 1.4, 0);
    sail.scale.z = 0.1;
    boat.add(hull, mast, sail);
    boat.position.set(7, 0, 4);
    scene.add(boat);

    const wave = (x: number, z: number, t: number) =>
      Math.sin(x * 0.18 + t) * 1.1 +
      Math.sin(z * 0.22 + t * 1.3) * 0.9 +
      Math.sin((x + z) * 0.1 + t * 0.6) * 0.7;

    let mx = 0;
    let my = 0;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove);

    const resize = () => {
      const w = cv.clientWidth;
      const h = cv.clientHeight;
      renderer.setSize(w, h, false);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", resize);
    resize();

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const loop = (ms: number) => {
      const t = ms * 0.0006;
      for (let i = 0; i < pos.count; i++)
        pos.setY(i, wave(base[i][0], base[i][1] - 20, t));
      pos.needsUpdate = true;
      geo.computeVertexNormals();

      boat.position.y = wave(7, -16, t) + 0.35;
      boat.rotation.z = Math.sin(t * 2) * 0.12;
      boat.rotation.x = Math.cos(t * 1.6) * 0.06;
      boat.position.x = 7 + Math.sin(t * 0.3) * 2;

      camera.position.x += (mx * 6 - camera.position.x) * 0.04;
      camera.position.y += (5 - my * 3 - camera.position.y) * 0.04;
      camera.lookAt(0, 2, -20);

      renderer.render(scene, camera);
      if (!still) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, []);

  /* ---- judul miring mengikuti mouse ---- */
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = heroInRef.current;
      if (!el || window.innerWidth < 600) return;
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      el.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 6}deg)`;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  /* ---- countdown ---- */
  useEffect(() => {
    const target = new Date(COUNTDOWN_TARGET).getTime();
    const tick = () => {
      const d = Math.max(0, target - Date.now()) / 1000;
      const v = [
        Math.floor(d / 86400),
        Math.floor((d % 86400) / 3600),
        Math.floor((d % 3600) / 60),
        Math.floor(d % 60),
      ];
      setTime(v.map((n) => String(n).padStart(2, "0")));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  /* ---- galeri: putar otomatis ---- */
  useEffect(() => {
    const id = setTimeout(() => setIdx((i) => i + 1), 4500);
    return () => clearTimeout(id);
  }, [idx]);

  /* ---- galeri: geser ---- */
  useEffect(() => {
    const up = (e: PointerEvent) => {
      const s = swipeStart.current;
      if (s !== null && Math.abs(e.clientX - s) > 40)
        setIdx((i) => i + (e.clientX < s ? 1 : -1));
      swipeStart.current = null;
    };
    window.addEventListener("pointerup", up);
    return () => window.removeEventListener("pointerup", up);
  }, []);

  /* ---- gelembung ---- */
  useEffect(() => {
    const c = bubbleRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    const fit = () => {
      c.width = window.innerWidth;
      c.height = window.innerHeight;
    };
    fit();
    window.addEventListener("resize", fit);

    const bs = Array.from({ length: 28 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 2 + Math.random() * 7,
      v: 0.3 + Math.random() * 0.8,
      p: Math.random() * 6,
    }));

    let raf = 0;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const draw = (t: number) => {
      ctx.clearRect(0, 0, c.width, c.height);
      for (const b of bs) {
        b.y -= b.v;
        if (b.y < -10) {
          b.y = c.height + 10;
          b.x = Math.random() * c.width;
        }
        const px = b.x + Math.sin(t * 0.001 + b.p) * 14;
        ctx.beginPath();
        ctx.arc(px, b.y, b.r, 0, 7);
        ctx.strokeStyle = "rgba(191,245,238,.5)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,.08)";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(px - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.25, 0, 7);
        ctx.fillStyle = "rgba(255,255,255,.6)";
        ctx.fill();
      }
      if (!still) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", fit);
    };
  }, []);

  const go = (d: number) => setIdx((i) => i + d);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setMsg("Terima kasih! Kami akan kabari kamu soal BCE 2027.");
    setEmail("");
  };

  const ringStyle: CSSProperties = {
    transform: `translateZ(-${RING_RADIUS}px) rotateY(${
      (-360 / GALLERY_IMAGES.length) * idx
    }deg)`,
  };

  return (
    <div className="bce">
      <style>{css}</style>
      <canvas ref={bubbleRef} id="bubbles" />

      {/* HERO */}
      <section id="hero">
        <div className="sun" />
        <canvas ref={seaRef} id="sea" />
        <div className="hero-in" ref={heroInRef}>
          <h1>Batam Campus Expo 2026</h1>
          <p>
            Terima kasih sudah hadir di BCE 2026. Sampai jumpa di gelombang
            berikutnya.
          </p>
          <a className="btn" href="#gal">
            Lihat kenangan kami
          </a>
        </div>
        <div className="scroll">Gulir untuk menyelam</div>
      </section>

      {/* STATISTIK */}
      <section id="stats">
        <div className="wrap">
          <h2>Satu hari, banyak arah baru</h2>
          <p className="lead">
            Pada 24 Januari 2026 di Pollux Mall, Batam Center, siswa bertemu
            perguruan tinggi negeri dari berbagai daerah.
          </p>
          <div className="stats">
            {STATS.map((s) => (
              <Tilt key={s.label} className="stat">
                <Counter n={s.n} />
                <span>{s.label}</span>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* COUNTDOWN */}
      <section id="count">
        <div className="wrap" style={{ textAlign: "center" }}>
          <h2>Menuju BCE 2027</h2>
          <p className="lead" style={{ marginInline: "auto" }}>
            Hitung mundur ke pelayaran berikutnya.
          </p>
          <div className="cd">
            {["Hari", "Jam", "Menit", "Detik"].map((label, i) => (
              <div key={label}>
                <b>{time[i]}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MOMEN TERBAIK */}
      <section id="hl">
        <div className="wrap">
          <h2>Momen terbaik</h2>
          <p className="lead">Empat hal yang paling dikenang dari BCE 2026.</p>
          <div className="cards">
            {HIGHLIGHTS.map((h) => (
              <Tilt key={h.title} className="card">
                <i>{h.icon}</i>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* GALERI */}
      <section id="gal">
        <div className="wrap">
          <h2>Galeri kenangan</h2>
          <p className="lead" style={{ marginInline: "auto" }}>
            Geser atau tekan tombol untuk memutar galeri.
          </p>
          <div
            className="stage"
            onPointerDown={(e) => (swipeStart.current = e.clientX)}
          >
            <div className="ring" style={ringStyle}>
              {GALLERY_IMAGES.map((name, i) => (
                <figure
                  key={name}
                  style={{
                    transform: `rotateY(${
                      (360 / GALLERY_IMAGES.length) * i
                    }deg) translateZ(${RING_RADIUS}px)`,
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    loading="lazy"
                    alt={`Foto BCE 2026 nomor ${i + 1}`}
                    src={`${IMAGE_BASE}${name}.jpg.webp`}
                    draggable={false}
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                </figure>
              ))}
            </div>
          </div>
          <div className="nav">
            <button onClick={() => go(-1)} aria-label="Foto sebelumnya">
              Sebelumnya
            </button>
            <button onClick={() => go(1)} aria-label="Foto berikutnya">
              Berikutnya
            </button>
          </div>
        </div>
      </section>

      {/* INFO + TESTIMONI */}
      <section id="about">
        <div className="wrap">
          <div className="info">
            <div>
              <h3>Tanggal dan tempat</h3>
              <p>
                24 Januari 2026
                <br />
                Pollux Mall, Batam Center
              </p>
            </div>
            <div>
              <h3>Apa itu Batam Campus Expo?</h3>
              <p>
                Acara untuk memperkenalkan para siswa dengan perguruan tinggi
                negeri di Indonesia.
              </p>
            </div>
          </div>
          <h2>Kata mereka</h2>
          <p className="lead">Cerita langsung dari peserta.</p>
          <div className="quotes">
            {QUOTES.map((q) => (
              <div className="q" key={q.by}>
                <p>{q.text}</p>
                <small>{q.by}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PENUTUP */}
      <section id="end">
        <div className="wrap">
          <h2>Terima kasih!</h2>
          <p className="lead" style={{ marginInline: "auto" }}>
            Ikuti kami untuk kabar terbaru tentang BCE 2027.
          </p>
          <form onSubmit={submit}>
            <input
              type="email"
              placeholder="Email kamu"
              aria-label="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button className="btn btn-submit" type="submit">
              Berlangganan
            </button>
          </form>
          <div id="msg" role="status">
            {msg}
          </div>
          <div className="soc">
            <a
              href="https://www.instagram.com/batamcampusexpo/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a href="#">Twitter</a>
            <a href="#">Facebook</a>
            <a href="#">YouTube</a>
            <a href="#">LinkedIn</a>
          </div>
          <footer>IT Department - Batam Campus Expo © 2026</footer>
        </div>
      </section>
    </div>
  );
}

/* ========= CSS ========= */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&family=Manrope:wght@400;500;700&display=swap');
html{scroll-behavior:smooth}
.bce{--deep:#031a2b;--mid:#06395a;--teal:#0fb5ae;--foam:#bff5ee;--sand:#ffd9a0;--coral:#ff7a6b;--ink:#e9fbff;--glass:rgba(8,60,92,.45);
font-family:Manrope,sans-serif;color:var(--ink);background:linear-gradient(#031a2b 0%,#04263d 40%,#021320 100%);line-height:1.65;overflow-x:hidden}
.bce *{box-sizing:border-box;margin:0;padding:0}
.bce h1,.bce h2,.bce h3{font-family:Fraunces,serif;line-height:1.1}
.bce section{position:relative;padding:110px 6vw}
.bce .wrap{max-width:1080px;margin:auto}
.bce h2{font-size:clamp(2rem,5vw,3.4rem);margin-bottom:14px}
.bce .lead{max-width:56ch;color:#a9d9e4;margin-bottom:48px}

/* hero */
.bce #hero{height:100vh;min-height:620px;padding:0;display:grid;place-items:center;text-align:center;overflow:hidden;background:linear-gradient(#ffb877 0%,#ff8f7a 22%,#2a7fa0 48%,#06395a 100%)}
.bce #sea{position:absolute;inset:0;width:100%;height:100%}
.bce .sun{position:absolute;left:50%;top:21%;width:230px;height:230px;margin-left:-115px;border-radius:50%;background:radial-gradient(#fff6d6,#ffd28a 55%,#ff9f6b);box-shadow:0 0 120px 40px rgba(255,190,120,.55);animation:bce-bob 9s ease-in-out infinite}
@keyframes bce-bob{50%{transform:translateY(14px)}}
.bce .hero-in{position:relative;z-index:2;padding:0 6vw;transform-style:preserve-3d;perspective:900px;margin-top:-6vh}
.bce .hero-in h1{font-size:clamp(2.6rem,9vw,7rem);font-weight:800;color:#fff;text-shadow:0 2px 0 #0b4a6b,0 6px 0 #083a57,0 12px 0 #062c44,0 24px 40px rgba(0,0,0,.45);transform:rotateX(14deg);letter-spacing:-.01em}
.bce .hero-in p{margin:26px auto 34px;max-width:46ch;font-size:1.15rem;color:#fff;text-shadow:0 2px 10px rgba(3,26,43,.7)}
.bce .btn{display:inline-block;padding:15px 32px;border-radius:999px;background:var(--coral);color:#2a0a05;font-weight:700;text-decoration:none;box-shadow:0 6px 0 #b8473a,0 16px 30px rgba(0,0,0,.35);transition:transform .15s,box-shadow .15s}
.bce .btn:hover{transform:translateY(3px);box-shadow:0 3px 0 #b8473a,0 8px 18px rgba(0,0,0,.35)}
.bce .btn-submit{border:0;cursor:pointer;font:inherit;font-weight:700}
.bce .scroll{position:absolute;bottom:26px;left:50%;translate:-50% 0;z-index:2;font-size:.85rem;color:#fff;opacity:.85}

/* stats */
.bce .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px;perspective:1000px}
.bce .stat{padding:36px 26px;border-radius:26px;background:var(--glass);border:1px solid rgba(191,245,238,.2);backdrop-filter:blur(10px);transform-style:preserve-3d;transition:transform .2s;box-shadow:0 30px 60px rgba(0,0,0,.35)}
.bce .stat b{display:block;font-family:Fraunces,serif;font-size:3.4rem;color:var(--sand);transform:translateZ(40px)}
.bce .stat span{transform:translateZ(20px);display:block;color:#a9d9e4}

/* countdown */
.bce #count{background:linear-gradient(#04263d,#06395a)}
.bce .cd{display:flex;flex-wrap:wrap;gap:20px;justify-content:center;perspective:900px}
.bce .cd div{width:140px;padding:26px 0;text-align:center;border-radius:22px;background:linear-gradient(160deg,#0fb5ae,#07607c);box-shadow:0 8px 0 #054a62,0 24px 40px rgba(0,0,0,.4);animation:bce-flip 6s ease-in-out infinite}
.bce .cd div:nth-child(2){animation-delay:.3s}.bce .cd div:nth-child(3){animation-delay:.6s}.bce .cd div:nth-child(4){animation-delay:.9s}
@keyframes bce-flip{0%,88%,100%{transform:rotateX(0)}94%{transform:rotateX(360deg)}}
.bce .cd b{display:block;font-family:Fraunces,serif;font-size:3rem}
.bce .cd span{font-size:.9rem;color:var(--foam)}

/* highlights */
.bce .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:26px;perspective:1100px}
.bce .card{padding:34px 26px;border-radius:26px;background:var(--glass);border:1px solid rgba(191,245,238,.18);transform-style:preserve-3d;transition:transform .15s ease-out;box-shadow:0 30px 60px rgba(0,0,0,.35);will-change:transform}
.bce .card i{width:66px;height:66px;border-radius:20px;display:grid;place-items:center;background:linear-gradient(160deg,#0fb5ae,#07607c);box-shadow:0 6px 0 #054a62,0 14px 24px rgba(0,0,0,.35);transform:translateZ(50px);margin-bottom:22px}
.bce .card svg{width:32px;height:32px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.bce .card h3{font-size:1.45rem;margin-bottom:8px;transform:translateZ(30px)}
.bce .card p{color:#a9d9e4;transform:translateZ(14px)}

/* gallery */
.bce #gal{background:radial-gradient(ellipse at 50% 100%,#0a5c80,#031a2b 70%);text-align:center;overflow:hidden}
.bce .stage{height:360px;perspective:1300px;margin:30px 0 20px;touch-action:pan-y;user-select:none}
.bce .ring{position:relative;width:300px;height:340px;margin:auto;transform-style:preserve-3d;transition:transform 1s cubic-bezier(.3,.8,.3,1)}
.bce .ring figure{position:absolute;inset:0;border-radius:20px;overflow:hidden;border:4px solid #e9fbff;background:linear-gradient(135deg,#0fb5ae,#06395a);box-shadow:0 20px 50px rgba(0,0,0,.5);-webkit-box-reflect:below 6px linear-gradient(transparent 70%,rgba(255,255,255,.25))}
.bce .ring img{width:100%;height:100%;object-fit:cover;display:block}
.bce .nav button{font:inherit;font-weight:700;margin:0 8px;padding:12px 26px;border:0;border-radius:999px;background:var(--teal);color:#032a2a;cursor:pointer;box-shadow:0 5px 0 #0a7773}
.bce .nav button:active{transform:translateY(3px);box-shadow:0 2px 0 #0a7773}

/* info + quotes */
.bce .info{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:26px;margin-bottom:60px}
.bce .info div{padding:30px;border-radius:24px;background:var(--glass);border:1px solid rgba(191,245,238,.18)}
.bce .info h3{margin-bottom:8px;color:var(--sand)}
.bce .quotes{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:26px;perspective:1100px}
.bce .q{padding:30px;border-radius:24px;background:linear-gradient(160deg,rgba(15,181,174,.28),rgba(6,57,90,.7));transform:rotateY(-8deg);transition:transform .4s;box-shadow:0 24px 50px rgba(0,0,0,.35)}
.bce .q:nth-child(2){transform:rotateY(0) translateZ(30px)}.bce .q:nth-child(3){transform:rotateY(8deg)}
.bce .q:hover{transform:rotateY(0) translateY(-8px)}
.bce .q p{font-family:Fraunces,serif;font-size:1.2rem;margin-bottom:18px}
.bce .q small{color:var(--foam)}

/* footer */
.bce #end{text-align:center;padding-bottom:70px;background:linear-gradient(#031a2b,#010a12)}
.bce form{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin:26px 0 40px}
.bce input{padding:15px 22px;border-radius:999px;border:2px solid rgba(191,245,238,.3);background:rgba(255,255,255,.07);color:#fff;font:inherit;min-width:260px}
.bce input:focus,.bce button:focus-visible,.bce a:focus-visible{outline:3px solid var(--sand);outline-offset:3px}
.bce #msg{min-height:1.5em;color:var(--foam)}
.bce .soc a{color:var(--foam);margin:0 12px}
.bce footer{margin-top:40px;font-size:.85rem;color:#79aebb}
.bce #bubbles{position:fixed;inset:0;pointer-events:none;z-index:5}
@media(prefers-reduced-motion:reduce){.bce *{animation:none!important;transition:none!important}}
@media(max-width:600px){.bce .hero-in h1{transform:none}.bce .cd div{width:42%}}
`;