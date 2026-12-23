"use client";

import Link from "next/link";
import { useState, type MouseEvent, type ReactNode } from "react";
import {
  BookOpenCheck, Bug, CheckCircle2, ChevronDown, Code2, Database, FileText,
  FolderKanban, FolderOpen, GitBranch, Menu, TestTube2, X, type LucideIcon,
} from "lucide-react";

const nav = [
  ["Features", "#features"],
  ["Methodology", "#method"],
  ["How It Works", "#workflow"],
  ["FAQ", "#faq"],
];

// Lapisan menara 3D di hero (dari bawah ke atas)
const layers: { name: string; note: string; icon: LucideIcon; color: string }[] = [
  { name: "Requirements", note: "User needs, scope, and use cases.", icon: FileText, color: "from-indigo-700 to-indigo-500" },
  { name: "Design", note: "Diagrams, database schema, and interfaces.", icon: Database, color: "from-blue-700 to-blue-500" },
  { name: "Development", note: "Code notes and technical decisions.", icon: Code2, color: "from-sky-600 to-sky-400" },
  { name: "Testing", note: "Test cases, results, and bug fixes.", icon: TestTube2, color: "from-cyan-500 to-teal-300" },
];

const features: [LucideIcon, string, string, string?][] = [
  [GitBranch, "Development Methodology", "Organize your project using RAD, Agile, Waterfall, or your own methodology.", "lg:col-span-2"],
  [FileText, "Documentation", "Document every phase with structured, downloadable reports."],
  [FolderKanban, "Tasks & Milestones", "Plan your work, manage tasks, and monitor milestones."],
  [Code2, "Code Notes", "Save snippets, explanations, and implementation notes."],
  [Bug, "Bug Tracker", "Record issues, their causes, and their solutions."],
  [TestTube2, "Testing & QA", "Manage test scenarios, test cases, and results.", "lg:col-span-2"],
  [Database, "Database Notes", "Keep structures, relationships, and schema changes organized.", "lg:col-span-2"],
  [FolderOpen, "Project Files", "Keep references, diagrams, and supporting files together.", "lg:col-span-2"],
];

const methods: Record<string, { text: string; phases: string[] }> = {
  RAD: { text: "Build prototypes quickly and refine them with user feedback.", phases: ["Requirements Planning", "User Design", "Construction", "Cutover"] },
  Agile: { text: "Deliver in short iterations and adapt as requirements change.", phases: ["Backlog", "Sprint Planning", "Build & Test", "Review"] },
  Waterfall: { text: "Finish each phase before moving to the next one.", phases: ["Analysis", "Design", "Implementation", "Testing"] },
};

const steps = [
  ["Create your project", "Define its identity, objectives, and development methodology."],
  ["Document every phase", "Record requirements, designs, implementation, testing, and decisions."],
  ["Track and export", "Monitor progress and generate project documentation as PDF."],
];

const faqs = [
  ["Which methodologies can I use?", "RAD, Agile, Waterfall, or your own custom phases."],
  ["Can I manage more than one project?", "Yes. Each project keeps its own documents, tasks, and notes."],
  ["Can I export my documentation?", "Yes, your documentation can be generated as a PDF."],
];

// Kartu yang miring mengikuti kursor
function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const move = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateY(-4px)`;
  };
  return (
    <div
      onMouseMove={move}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "")}
      className={`transition-transform duration-200 [transform-style:preserve-3d] ${className}`}
    >
      {children}
    </div>
  );
}

function Heading({ title, text, light = false }: { title: string; text: string; light?: boolean }) {
  return (
    <div className="mb-14 max-w-2xl">
      <h2 className={`text-3xl font-extrabold tracking-tight md:text-5xl ${light ? "text-white" : "text-slate-950"}`}>{title}</h2>
      <p className={`mt-4 leading-8 ${light ? "text-blue-200" : "text-slate-600"}`}>{text}</p>
    </div>
  );
}

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";
const button = "inline-block rounded-xl px-7 py-4 text-sm font-bold transition active:translate-y-1 active:shadow-none";

export default function Home() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(3);
  const [method, setMethod] = useState("RAD");
  const [faq, setFaq] = useState<number | null>(0);

  return (
    <main className="min-h-screen overflow-x-clip bg-white text-slate-800">
      <nav className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
        <div className={`${wrap} flex h-20 items-center justify-between`}>
          <Link href="/" className="flex items-center gap-3 text-xl font-extrabold text-slate-950">
            <span className="rounded-xl bg-blue-600 p-2.5 text-white shadow-[0_5px_0_#1e3a8a]"><BookOpenCheck size={22} /></span>
            TA Notes
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="text-sm font-semibold text-slate-600 hover:text-blue-600">{label}</a>
            ))}
            <Link href="/dashboard" className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-[0_5px_0_#1e3a8a] active:translate-y-1 active:shadow-none">
              Open Workspace
            </Link>
          </div>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className="rounded-lg border border-slate-200 p-2 md:hidden">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {open && (
          <div className="flex flex-col gap-4 border-t border-slate-100 bg-white px-6 py-5 md:hidden">
            {[...nav, ["Open Workspace", "/dashboard"]].map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="font-semibold">{label}</Link>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="bg-[radial-gradient(ellipse_at_top_right,#dbeafe,transparent_60%)]">
        <div className={`${wrap} grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28`}>
          <div>
            <h1 className="text-5xl font-extrabold leading-[1.08] tracking-tight text-slate-950 lg:text-7xl">
              Every project has a story. Document every step.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Manage your methodology, track progress, and keep every technical decision in one organized workspace.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/dashboard" className={`${button} bg-blue-600 text-white shadow-[0_6px_0_#1e3a8a]`}>Open Workspace</Link>
              <a href="#features" className={`${button} border border-slate-200 bg-white shadow-[0_6px_0_#cbd5e1]`}>Explore Features</a>
            </div>
          </div>

          {/* Menara 3D interaktif */}
          <div>
            <div className="relative mx-auto h-[380px] w-full max-w-md [perspective:1100px]">
              <div className="absolute left-1/2 top-[62%] [transform-style:preserve-3d] [transform:rotateX(58deg)_rotateZ(-42deg)]">
                {layers.map((layer, i) => {
                  const Icon = layer.icon;
                  const z = i * 56 + (active === i ? 30 : 0);
                  return (
                    <button
                      key={layer.name}
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      aria-pressed={active === i}
                      style={{ transform: `translate3d(-50%, -50%, ${z}px)` }}
                      className={`absolute flex h-52 w-52 flex-col justify-end rounded-3xl border border-white/50 bg-gradient-to-br p-5 text-left text-white shadow-[10px_10px_0_rgba(30,58,138,0.25)] transition-transform duration-500 sm:h-60 sm:w-60 ${layer.color}`}
                    >
                      <Icon size={34} />
                      <span className="mt-2 text-lg font-extrabold">{layer.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <p aria-live="polite" className="mt-4 text-center text-sm text-slate-600">
              <strong className="text-blue-700">{layers[active].name}:</strong> {layers[active].note}
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="scroll-mt-20 bg-slate-50 py-24">
        <div className={wrap}>
          <Heading title="Your entire project, organized" text="From the first idea to deployment, every part of your development journey stays documented." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map(([Icon, title, text, span = ""]) => (
              <Tilt key={title} className={`rounded-3xl border border-slate-200 bg-white p-7 hover:shadow-2xl hover:shadow-blue-200/60 ${span}`}>
                <span className="inline-block rounded-2xl bg-blue-600 p-3 text-white shadow-[0_6px_0_#1e3a8a] [transform:translateZ(40px)]"><Icon size={24} /></span>
                <h3 className="mt-7 text-lg font-bold text-slate-950">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* METHODOLOGY */}
      <section id="method" className="scroll-mt-20 bg-blue-950 py-24">
        <div className={wrap}>
          <Heading light title="Follow the way you build" text="Choose a methodology and see the phases you will document." />
          <div className="flex flex-wrap gap-3">
            {Object.keys(methods).map((key) => (
              <button key={key} onClick={() => setMethod(key)} aria-pressed={method === key} className={`rounded-xl px-6 py-3 text-sm font-bold ${method === key ? "bg-cyan-300 text-blue-950 shadow-[0_5px_0_#0e7490]" : "bg-white/10 text-white hover:bg-white/20"}`}>
                {key}
              </button>
            ))}
          </div>
          <p className="mt-8 text-blue-100">{methods[method].text}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-4">
            {methods[method].phases.map((phase, i) => (
              <Tilt key={phase} className="rounded-2xl border border-white/15 bg-white/10 p-6 text-white shadow-[0_12px_0_rgba(0,0,0,0.3)]">
                <span className="text-4xl font-extrabold text-cyan-300">{i + 1}</span>
                <h3 className="mt-5 font-bold">{phase}</h3>
              </Tilt>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW: kartu menumpuk saat di-scroll */}
      <section id="workflow" className="scroll-mt-20 py-24">
        <div className="mx-auto max-w-4xl px-6">
          <Heading title="How it works" text="Three steps from an empty project to a complete report." />
          {steps.map(([title, text], i) => (
            <div key={title} style={{ top: 110 + i * 24 }} className="sticky mb-8 rounded-3xl border border-blue-100 bg-white p-8 shadow-2xl shadow-blue-200/50 md:p-12">
              <span className="font-bold text-blue-600">Step {i + 1}</span>
              <h3 className="mt-3 text-2xl font-extrabold text-slate-950 md:text-3xl">{title}</h3>
              <p className="mt-3 leading-8 text-slate-600">{text}</p>
              <CheckCircle2 className="mt-6 text-blue-600" size={28} />
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 bg-slate-50 py-24">
        <div className="mx-auto max-w-3xl px-6">
          <Heading title="Common questions" text="The basics before you start your first project." />
          {faqs.map(([q, a], i) => (
            <div key={q} className="mb-4 rounded-2xl border border-slate-200 bg-white">
              <button onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i} className="flex w-full items-center justify-between gap-4 p-6 text-left font-bold">
                {q}
                <ChevronDown className={`shrink-0 text-blue-600 transition ${faq === i ? "rotate-180" : ""}`} />
              </button>
              {faq === i && <p className="px-6 pb-6 text-slate-600">{a}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <Tilt className="mx-auto max-w-5xl rounded-[2rem] bg-gradient-to-br from-blue-600 to-indigo-800 px-8 py-20 text-center text-white shadow-[0_18px_0_#172554]">
          <h2 className="text-3xl font-extrabold [transform:translateZ(50px)] md:text-5xl">Start documenting your development journey</h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-blue-100">Every idea, challenge, and improvement deserves to be recorded.</p>
          <Link href="/dashboard" className={`${button} mt-9 bg-white text-blue-800 shadow-[0_6px_0_#93c5fd]`}>Open Workspace</Link>
        </Tilt>
      </section>

      <footer className="border-t border-slate-200 py-10">
        <div className={`${wrap} flex flex-col items-center justify-between gap-4 text-sm text-slate-500 md:flex-row`}>
          <p className="font-bold text-slate-900">TA Notes</p>
          <p>Document your process. Understand your progress.</p>
          <p>© 2026 TA Notes. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}