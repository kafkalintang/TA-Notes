"use client";

/**
 * Batam Campus Expo 2026 - versi laut 3D (tanpa dependensi tambahan)
 * Taruh di: app/testing/page.tsx  (atau app/page.tsx)
 * Tidak perlu install apa pun. Laut 3D memakai WebGL bawaan browser.
 */

import { useEffect, useRef, useState } from "react";
import type {
  CSSProperties,
  FormEvent,
  PointerEvent as RPointerEvent,
  ReactNode,
} from "react";

/* ========= konfigurasi (ubah di sini) ========= */
const COUNTDOWN_TARGET = "2027-01-24T09:00:00+07:00";
const GALLERY_IMAGES = ["DSC06605", "IMG_0396", "IMG_0343", "IMG_0414"];
const IMAGE_BASE = "https://batamcampusexpo.com/public/";
const RING_RADIUS = 330;

/* ========= ikon (path gaya garis) ========= */
const P = {
  anchor: (
    <>
      <circle cx="12" cy="5" r="3" />
      <path d="M12 22V8M5 12H2a10 10 0 0 0 20 0h-3" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  cap: (
    <>
      <path d="M22 10 12 5 2 10l10 5 10-5Z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </>
  ),
  calCheck: (
    <>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" />
    </>
  ),
  mic: (
    <>
      <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3" />
    </>
  ),
  waves: (
    <>
      <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  palette: (
    <>
      <circle cx="13.5" cy="6.5" r=".6" />
      <circle cx="17.5" cy="10.5" r=".6" />
      <circle cx="8.5" cy="7.5" r=".6" />
      <circle cx="6.5" cy="12.5" r=".6" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.5-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6Z" />
    </>
  ),
  pin: (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </>
  ),
  building: (
    <>
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" />
    </>
  ),
  quote: (
    <>
      <path d="M10 11H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6c0 2-1 4-4 5" />
      <path d="M20 11h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v6c0 2-1 4-4 5" />
    </>
  ),
  send: (
    <>
      <path d="m22 2-7 20-4-9-9-4Z" />
      <path d="M22 2 11 13" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  left: <path d="m15 18-6-6 6-6" />,
  right: <path d="m9 18 6-6-6-6" />,
  insta: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" />
    </>
  ),
  x: <path d="M4 4l16 16M20 4 4 20" />,
  fb: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  yt: (
    <>
      <path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49 49 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49 49 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </>
  ),
  inl: (
    <>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </>
  ),
};

type Tone = "teal" | "coral" | "sand" | "violet";

/** Ikon 3D timbul: ubin berlapis + glyph dengan ekstrusi */
function Icon3D({
  children,
  tone = "teal",
  size = 66,
  delay = 0,
}: {
  children: ReactNode;
  tone?: Tone;
  size?: number;
  delay?: number;
}) {
  return (
    <span
      className={`ic3 ${tone}`}
      style={{ "--s": `${size}px`, "--d": `${delay}s` } as CSSProperties}
    >
      <span className="face">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {children}
        </svg>
      </span>
    </span>
  );
}

/** Ikon mini untuk tombol: garis dengan ekstrusi */
const Mini = ({ children }: { children: ReactNode }) => (
  <svg className="mini" viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

/* ========= data ========= */
const STATS: { n: number; label: string; icon: ReactNode; tone: Tone }[] = [
  { n: 1500, label: "Total partisipan", icon: P.users, tone: "teal" },
  { n: 25, label: "Kampus dan universitas", icon: P.cap, tone: "sand" },
  { n: 12, label: "Acara terselenggara", icon: P.calCheck, tone: "coral" },
];

const HIGHLIGHTS: {
  icon: ReactNode;
  title: string;
  text: string;
  tone: Tone;
}[] = [
  {
    icon: P.mic,
    tone: "teal",
    title: "Inspiring Talks",
    text: "Keynote dari berbagai mahasiswa yang berbagi pengalaman dan wawasan.",
  },
  {
    icon: P.waves,
    tone: "violet",
    title: "Sambutan",
    text: "Sambutan dari orang-orang hebat di Batam.",
  },
  {
    icon: P.target,
    tone: "coral",
    title: "Game dan Booth",
    text: "Game dan booth seru dari Batam Campus Expo.",
  },
  {
    icon: P.palette,
    tone: "sand",
    title: "Acara lainnya",
    text: "Rangkaian acara menarik lain yang diadakan selama expo.",
  },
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

const SOCIALS: { label: string; icon: ReactNode; href: string; tone: Tone }[] =
  [
    {
      label: "Instagram",
      icon: P.insta,
      href: "https://www.instagram.com/batamcampusexpo/",
      tone: "coral",
    },
    { label: "Twitter", icon: P.x, href: "#", tone: "teal" },
    { label: "Facebook", icon: P.fb, href: "#", tone: "violet" },
    { label: "YouTube", icon: P.yt, href: "#", tone: "coral" },
    { label: "LinkedIn", icon: P.inl, href: "#", tone: "sand" },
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

/* ========= WebGL murni: matematika matriks ========= */
type V3 = [number, number, number];

function perspective(fovy: number, aspect: number, n: number, f: number) {
  const t = 1 / Math.tan(fovy / 2);
  const nf = 1 / (n - f);
  return new Float32Array([
    t / aspect, 0, 0, 0,
    0, t, 0, 0,
    0, 0, (f + n) * nf, -1,
    0, 0, 2 * f * n * nf, 0,
  ]);
}

function lookAt(e: V3, c: V3, u: V3) {
  let zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2];
  let l = Math.hypot(zx, zy, zz);
  zx /= l; zy /= l; zz /= l;
  let xx = u[1] * zz - u[2] * zy;
  let xy = u[2] * zx - u[0] * zz;
  let xz = u[0] * zy - u[1] * zx;
  l = Math.hypot(xx, xy, xz);
  xx /= l; xy /= l; xz /= l;
  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;
  return new Float32Array([
    xx, yx, zx, 0,
    xy, yy, zy, 0,
    xz, yz, zz, 0,
    -(xx * e[0] + xy * e[1] + xz * e[2]),
    -(yx * e[0] + yy * e[1] + yz * e[2]),
    -(zx * e[0] + zy * e[1] + zz * e[2]),
    1,
  ]);
}

function mul(a: Float32Array, b: Float32Array) {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++) {
      let s = 0;
      for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k];
      o[c * 4 + r] = s;
    }
  return o;
}

const VS = `
attribute vec2 aPos;
uniform mat4 uMVP;
uniform float uT;
varying vec3 vN;
varying vec3 vW;
varying float vH;
void main(){
  float x=aPos.x, z=aPos.y, t=uT;
  float h=sin(x*.18+t)*1.1+sin(z*.22+t*1.3)*.9+sin((x+z)*.1+t*.6)*.7;
  float dx=cos(x*.18+t)*.198+cos((x+z)*.1+t*.6)*.07;
  float dz=cos(z*.22+t*1.3)*.198+cos((x+z)*.1+t*.6)*.07;
  vN=normalize(vec3(-dx,1.,-dz));
  vW=vec3(x,h,z);
  vH=h;
  gl_Position=uMVP*vec4(x,h,z,1.);
}`;

const FS = `
precision mediump float;
uniform vec3 uEye;
varying vec3 vN;
varying vec3 vW;
varying float vH;
void main(){
  vec3 N=normalize(vN);
  vec3 V=normalize(uEye-vW);
  vec3 L=normalize(vec3(0.,.28,-1.));
  float diff=max(dot(N,L),0.)*.55+.35;
  vec3 Hh=normalize(L+V);
  float spec=pow(max(dot(N,Hh),0.),90.);
  float fres=pow(1.-max(dot(N,V),0.),3.);
  vec3 deep=vec3(.02,.24,.36);
  vec3 shallow=vec3(.06,.55,.62);
  vec3 col=mix(deep,shallow,clamp(vH*.25+.5,0.,1.))*diff;
  col+=vec3(1.,.72,.45)*spec*1.2+vec3(.55,.8,.9)*fres*.35;
  float d=length(uEye-vW);
  col=mix(col,vec3(.165,.5,.63),smoothstep(25.,95.,d));
  gl_FragColor=vec4(col,1.-smoothstep(88.,102.,d));
}`;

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

  /* ---- laut 3D (WebGL murni) ---- */
  useEffect(() => {
    const cv = seaRef.current;
    if (!cv) return;
    const gl = cv.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
    });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    /* grid laut */
    const NX = 120;
    const NZ = 120;
    const verts = new Float32Array((NX + 1) * (NZ + 1) * 2);
    let k = 0;
    for (let j = 0; j <= NZ; j++)
      for (let i = 0; i <= NX; i++) {
        verts[k++] = -80 + (160 * i) / NX;
        verts[k++] = -100 + (130 * j) / NZ;
      }
    const idxs = new Uint16Array(NX * NZ * 6);
    k = 0;
    for (let j = 0; j < NZ; j++)
      for (let i = 0; i < NX; i++) {
        const a = j * (NX + 1) + i;
        const b = a + 1;
        const c = a + NX + 1;
        const d = c + 1;
        idxs[k++] = a; idxs[k++] = c; idxs[k++] = b;
        idxs[k++] = b; idxs[k++] = c; idxs[k++] = d;
      }

    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);
    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idxs, gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uMVP = gl.getUniformLocation(prog, "uMVP");
    const uT = gl.getUniformLocation(prog, "uT");
    const uEye = gl.getUniformLocation(prog, "uEye");

    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.clearColor(0, 0, 0, 0);

    let aspect = 1;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = cv.clientWidth;
      const h = cv.clientHeight;
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      gl.viewport(0, 0, cv.width, cv.height);
      aspect = w / h;
    };
    window.addEventListener("resize", resize);
    resize();

    let mx = 0;
    let my = 0;
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove);

    const eye: V3 = [0, 5, 22];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const frame = (ms: number) => {
      const t = ms * 0.0006;
      eye[0] += (mx * 6 - eye[0]) * 0.04;
      eye[1] += (5 - my * 3 - eye[1]) * 0.04;
      const proj = perspective((55 * Math.PI) / 180, aspect, 0.1, 200);
      const view = lookAt(eye, [0, 2, -20], [0, 1, 0]);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(uMVP, false, mul(proj, view));
      gl.uniform1f(uT, t);
      gl.uniform3f(uEye, eye[0], eye[1], eye[2]);
      gl.drawElements(gl.TRIANGLES, idxs.length, gl.UNSIGNED_SHORT, 0);
      if (!still) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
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

  const submit = (e: FormEvent) => {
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

        {/* perahu layar */}
        <svg className="boat" viewBox="0 0 120 110" aria-hidden="true">
          <defs>
            <linearGradient id="sl" x1="0" x2="1">
              <stop offset="0" stopColor="#fff" />
              <stop offset="1" stopColor="#ffd9a0" />
            </linearGradient>
            <linearGradient id="hl" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ff9a8c" />
              <stop offset="1" stopColor="#c9483a" />
            </linearGradient>
          </defs>
          <path d="M58 6v76" stroke="#6a4a3a" strokeWidth="3" />
          <path d="M62 10c22 14 34 36 36 64H62Z" fill="url(#sl)" />
          <path d="M54 22c-14 14-24 32-26 52h26Z" fill="#e9fbff" opacity=".9" />
          <path d="M14 80h92l-14 22H30Z" fill="url(#hl)" />
          <path d="M14 80h92" stroke="#fff" strokeWidth="2" opacity=".6" />
        </svg>

        <div className="hero-in" ref={heroInRef}>
          <div className="badge">
            <Icon3D tone="sand" size={74}>
              {P.anchor}
            </Icon3D>
          </div>
          <h1>Batam Campus Expo 2026</h1>
          <p>
            Terima kasih sudah hadir di BCE 2026. Sampai jumpa di gelombang
            berikutnya.
          </p>
          <a className="btn" href="#gal">
            Lihat kenangan kami
            <Mini>{P.arrow}</Mini>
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
            {STATS.map((s, i) => (
              <Tilt key={s.label} className="stat">
                <div className="ico">
                  <Icon3D tone={s.tone} size={60} delay={i * 0.4}>
                    {s.icon}
                  </Icon3D>
                </div>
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
            {HIGHLIGHTS.map((h, i) => (
              <Tilt key={h.title} className="card">
                <div className="ico">
                  <Icon3D tone={h.tone} delay={i * 0.35}>
                    {h.icon}
                  </Icon3D>
                </div>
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
              <Mini>{P.left}</Mini>
              Sebelumnya
            </button>
            <button onClick={() => go(1)} aria-label="Foto berikutnya">
              Berikutnya
              <Mini>{P.right}</Mini>
            </button>
          </div>
        </div>
      </section>

      {/* INFO + TESTIMONI */}
      <section id="about">
        <div className="wrap">
          <div className="info">
            <div>
              <div className="info-h">
                <Icon3D tone="coral" size={52}>
                  {P.pin}
                </Icon3D>
                <h3>Tanggal dan tempat</h3>
              </div>
              <p>
                24 Januari 2026
                <br />
                Pollux Mall, Batam Center
              </p>
            </div>
            <div>
              <div className="info-h">
                <Icon3D tone="violet" size={52} delay={0.4}>
                  {P.building}
                </Icon3D>
                <h3>Apa itu Batam Campus Expo?</h3>
              </div>
              <p>
                Acara untuk memperkenalkan para siswa dengan perguruan tinggi
                negeri di Indonesia.
              </p>
            </div>
          </div>
          <h2>Kata mereka</h2>
          <p className="lead">Cerita langsung dari peserta.</p>
          <div className="quotes">
            {QUOTES.map((q, i) => (
              <div className="q" key={q.by}>
                <Icon3D tone="sand" size={46} delay={i * 0.3}>
                  {P.quote}
                </Icon3D>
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
              <Mini>{P.send}</Mini>
            </button>
          </form>
          <div id="msg" role="status">
            {msg}
          </div>
          <div className="soc">
            {SOCIALS.map((s, i) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                title={s.label}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
              >
                <Icon3D tone={s.tone} size={50} delay={i * 0.25}>
                  {s.icon}
                </Icon3D>
              </a>
            ))}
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
.bce{--teal:#0fb5ae;--foam:#bff5ee;--sand:#ffd9a0;--coral:#ff7a6b;--ink:#e9fbff;--glass:rgba(8,60,92,.45);
font-family:Manrope,sans-serif;color:var(--ink);background:linear-gradient(#031a2b 0%,#04263d 40%,#021320 100%);line-height:1.65;overflow-x:hidden}
.bce *{box-sizing:border-box;margin:0;padding:0}
.bce h1,.bce h2,.bce h3{font-family:Fraunces,serif;line-height:1.1}
.bce section{position:relative;padding:110px 6vw}
.bce .wrap{max-width:1080px;margin:auto}
.bce h2{font-size:clamp(2rem,5vw,3.4rem);margin-bottom:14px}
.bce .lead{max-width:56ch;color:#a9d9e4;margin-bottom:48px}

/* ===== ikon 3D timbul ===== */
.bce .ic3{--c1:#6ff5ea;--c2:#0fb5ae;--c3:#07607c;--side:#054a62;--glyph:#0a7773;
display:inline-block;width:var(--s);height:var(--s);transform-style:preserve-3d;perspective:400px}
.bce .ic3.coral{--c1:#ffb3a6;--c2:#ff7a6b;--c3:#c9483a;--side:#8f2f25;--glyph:#8f2f25}
.bce .ic3.sand{--c1:#fff0c9;--c2:#ffd28a;--c3:#e8913f;--side:#a85f1f;--glyph:#a85f1f}
.bce .ic3.violet{--c1:#c9b8ff;--c2:#8a76f0;--c3:#4b3bb0;--side:#31257f;--glyph:#31257f}
.bce .ic3 .face{display:grid;place-items:center;width:100%;height:100%;border-radius:28%;
background:radial-gradient(circle at 30% 22%,var(--c1),var(--c2) 45%,var(--c3));
box-shadow:inset 0 3px 0 rgba(255,255,255,.65),inset 0 -8px 12px rgba(0,0,0,.28),0 8px 0 var(--side),0 18px 24px rgba(0,0,0,.42);
animation:bce-float 4.6s ease-in-out infinite;animation-delay:var(--d,0s);position:relative}
.bce .ic3 .face::after{content:"";position:absolute;left:12%;top:8%;width:46%;height:22%;border-radius:50%;
background:linear-gradient(rgba(255,255,255,.7),rgba(255,255,255,0));transform:rotate(-18deg);pointer-events:none}
.bce .ic3 svg{width:52%;height:52%;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;
filter:drop-shadow(0 1px 0 var(--glyph)) drop-shadow(0 2px 0 var(--glyph)) drop-shadow(0 3px 0 var(--glyph)) drop-shadow(0 4px 0 var(--side)) drop-shadow(0 8px 6px rgba(0,0,0,.4))}
@keyframes bce-float{0%,100%{transform:translateY(0) rotateX(0) rotateY(0)}50%{transform:translateY(-8px) rotateX(10deg) rotateY(-12deg)}}
.bce .ico{transform:translateZ(50px);margin-bottom:22px;display:inline-block;transform-style:preserve-3d}
.bce .mini{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;margin:0 8px;vertical-align:-4px;
filter:drop-shadow(0 1px 0 rgba(0,0,0,.35)) drop-shadow(0 2px 0 rgba(0,0,0,.25))}

/* hero */
.bce #hero{height:100vh;min-height:640px;padding:0;display:grid;place-items:center;text-align:center;overflow:hidden;background:linear-gradient(#ffb877 0%,#ff8f7a 22%,#2a7fa0 48%,#06395a 100%)}
.bce #sea{position:absolute;inset:0;width:100%;height:100%}
.bce .sun{position:absolute;left:50%;top:21%;width:230px;height:230px;margin-left:-115px;border-radius:50%;background:radial-gradient(#fff6d6,#ffd28a 55%,#ff9f6b);box-shadow:0 0 120px 40px rgba(255,190,120,.55);animation:bce-bob 9s ease-in-out infinite}
@keyframes bce-bob{50%{transform:translateY(14px)}}
.bce .boat{position:absolute;right:14%;top:51%;width:clamp(70px,9vw,130px);z-index:1;filter:drop-shadow(0 14px 10px rgba(0,0,0,.35));animation:bce-sail 6s ease-in-out infinite;transform-origin:50% 90%}
@keyframes bce-sail{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(8px) rotate(5deg)}}
.bce .hero-in{position:relative;z-index:2;padding:0 6vw;transform-style:preserve-3d;perspective:900px;margin-top:-6vh}
.bce .badge{margin-bottom:18px;display:flex;justify-content:center}
.bce .hero-in h1{font-size:clamp(2.6rem,9vw,7rem);font-weight:800;color:#fff;text-shadow:0 2px 0 #0b4a6b,0 6px 0 #083a57,0 12px 0 #062c44,0 24px 40px rgba(0,0,0,.45);transform:rotateX(14deg);letter-spacing:-.01em}
.bce .hero-in p{margin:26px auto 34px;max-width:46ch;font-size:1.15rem;color:#fff;text-shadow:0 2px 10px rgba(3,26,43,.7)}
.bce .btn{display:inline-block;padding:15px 30px;border-radius:999px;background:var(--coral);color:#2a0a05;font-weight:700;text-decoration:none;box-shadow:0 6px 0 #b8473a,0 16px 30px rgba(0,0,0,.35);transition:transform .15s,box-shadow .15s}
.bce .btn:hover{transform:translateY(3px);box-shadow:0 3px 0 #b8473a,0 8px 18px rgba(0,0,0,.35)}
.bce .btn-submit{border:0;cursor:pointer;font:inherit;font-weight:700}
.bce .scroll{position:absolute;bottom:26px;left:50%;translate:-50% 0;z-index:2;font-size:.85rem;color:#fff;opacity:.85}

/* stats */
.bce .stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px;perspective:1000px}
.bce .stat{padding:36px 26px;border-radius:26px;background:var(--glass);border:1px solid rgba(191,245,238,.2);backdrop-filter:blur(10px);transform-style:preserve-3d;transition:transform .2s;box-shadow:0 30px 60px rgba(0,0,0,.35)}
.bce .stat b{display:block;font-family:Fraunces,serif;font-size:3.4rem;color:var(--sand);transform:translateZ(40px)}
.bce .stat span.lbl,.bce .stat>span{transform:translateZ(20px);display:block;color:#a9d9e4}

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
.bce .card h3{font-size:1.45rem;margin-bottom:8px;transform:translateZ(30px)}
.bce .card p{color:#a9d9e4;transform:translateZ(14px)}


/* gallery */
.bce #gal{background:radial-gradient(ellipse at 50% 100%,#0a5c80,#031a2b 70%);text-align:center;overflow:hidden}
.bce .stage{height:360px;perspective:1300px;margin:30px 0 20px;touch-action:pan-y;user-select:none}
.bce .ring{position:relative;width:300px;height:340px;margin:auto;transform-style:preserve-3d;transition:transform 1s cubic-bezier(.3,.8,.3,1)}
.bce .ring figure{position:absolute;inset:0;border-radius:20px;overflow:hidden;border:4px solid #e9fbff;background:linear-gradient(135deg,#0fb5ae,#06395a);box-shadow:0 20px 50px rgba(0,0,0,.5);-webkit-box-reflect:below 6px linear-gradient(transparent 70%,rgba(255,255,255,.25))}
.bce .ring img{width:100%;height:100%;object-fit:cover;display:block}
.bce .nav button{font:inherit;font-weight:700;margin:0 8px;padding:12px 22px;border:0;border-radius:999px;background:var(--teal);color:#032a2a;cursor:pointer;box-shadow:0 5px 0 #0a7773}
.bce .nav button:active{transform:translateY(3px);box-shadow:0 2px 0 #0a7773}

/* info + quotes */
.bce .info{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:26px;margin-bottom:60px}
.bce .info>div{padding:30px;border-radius:24px;background:var(--glass);border:1px solid rgba(191,245,238,.18)}
.bce .info-h{display:flex;align-items:center;gap:18px;margin-bottom:14px}
.bce .info h3{color:var(--sand)}
.bce .quotes{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:26px;perspective:1100px}
.bce .q{padding:30px;border-radius:24px;background:linear-gradient(160deg,rgba(15,181,174,.28),rgba(6,57,90,.7));transform:rotateY(-8deg);transition:transform .4s;box-shadow:0 24px 50px rgba(0,0,0,.35)}
.bce .q:nth-child(2){transform:rotateY(0) translateZ(30px)}.bce .q:nth-child(3){transform:rotateY(8deg)}
.bce .q:hover{transform:rotateY(0) translateY(-8px)}
.bce .q .ic3{margin-bottom:22px}
.bce .q p{font-family:Fraunces,serif;font-size:1.2rem;margin-bottom:18px}
.bce .q small{color:var(--foam)}

/* footer */
.bce #end{text-align:center;padding-bottom:70px;background:linear-gradient(#031a2b,#010a12)}
.bce form{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin:26px 0 40px}
.bce input{padding:15px 22px;border-radius:999px;border:2px solid rgba(191,245,238,.3);background:rgba(255,255,255,.07);color:#fff;font:inherit;min-width:260px}
.bce input:focus,.bce button:focus-visible,.bce a:focus-visible{outline:3px solid var(--sand);outline-offset:3px}
.bce #msg{min-height:1.5em;color:var(--foam);margin-bottom:24px}
.bce .soc{display:flex;gap:26px;justify-content:center;flex-wrap:wrap;padding-bottom:14px}
.bce .soc a{display:inline-block;transition:transform .2s}
.bce .soc a:hover{transform:translateY(-6px) scale(1.08)}
.bce footer{margin-top:40px;font-size:.85rem;color:#79aebb}
.bce #bubbles{position:fixed;inset:0;pointer-events:none;z-index:5}
@media(prefers-reduced-motion:reduce){.bce *{animation:none!important;transition:none!important}}
@media(max-width:600px){.bce .hero-in h1{transform:none}.bce .cd div{width:42%}.bce .boat{right:6%}}
`;