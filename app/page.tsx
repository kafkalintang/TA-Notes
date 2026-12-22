
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  FolderKanban,
  GitBranch,
  FileText,
  Code2,
  Bug,
  TestTube2,
  Database,
  FolderOpen,
  ChartNoAxesCombined,
  CheckCircle2,
  Layers3,
  Clock3,
  ShieldCheck,
  Sparkles,
  Menu,
} from "lucide-react";

const features = [
  {
    icon: GitBranch,
    title: "Development Methodology",
    description:
      "Organize your project using RAD, Agile, Waterfall, or your own methodology.",
  },
  {
    icon: FileText,
    title: "Documentation",
    description:
      "Document every development phase with structured and downloadable reports.",
  },
  {
    icon: FolderKanban,
    title: "Tasks & Milestones",
    description:
      "Plan your work, manage tasks, and monitor project milestones.",
  },
  {
    icon: Code2,
    title: "Code Notes",
    description:
      "Save code snippets, technical explanations, and implementation notes.",
  },
  {
    icon: Bug,
    title: "Bug Tracker",
    description:
      "Record issues, understand their causes, and document solutions.",
  },
  {
    icon: TestTube2,
    title: "Testing & QA",
    description:
      "Manage test scenarios, test cases, and testing results.",
  },
  {
    icon: Database,
    title: "Database Notes",
    description:
      "Keep database structures, relationships, and schema changes organized.",
  },
  {
    icon: FolderOpen,
    title: "Project Files",
    description:
      "Keep all your project references, diagrams, and supporting files together.",
  },
];

const benefits = [
  {
    icon: Layers3,
    title: "Everything in One Place",
    description: "Keep your entire project organized in one workspace.",
  },
  {
    icon: Clock3,
    title: "Track Every Progress",
    description: "Know what you have done and what needs to be completed.",
  },
  {
    icon: ShieldCheck,
    title: "Private Workspace",
    description: "Your personal project documentation stays protected.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-800">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-200">
              <BookOpenCheck size={23} className="text-white" />
            </div>

            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                TA Notes
              </h1>
              <p className="text-[10px] font-semibold tracking-[2px] text-slate-400">
                PROJECT WORKSPACE
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-9 md:flex">
            <Link href="#features" className="text-sm font-medium text-slate-600 hover:text-blue-600">
              Features
            </Link>
            <Link href="#workflow" className="text-sm font-medium text-slate-600 hover:text-blue-600">
              How It Works
            </Link>
            <Link href="#about" className="text-sm font-medium text-slate-600 hover:text-blue-600">
              About
            </Link>
          </div>

          <Link
            href="/dashboard"
            className="hidden items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700 md:flex"
          >
            Explore Workspace
            <ArrowRight size={16} />
          </Link>

          <button
            aria-label="Navigation menu"
            className="rounded-lg border border-slate-200 p-2 md:hidden"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative">
        <div className="absolute -right-40 -top-32 h-[500px] w-[500px] rounded-full bg-blue-50 blur-3xl" />
        <div className="absolute -left-40 top-60 h-80 w-80 rounded-full bg-sky-50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-10 lg:py-32">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2">
              <Sparkles size={15} className="text-blue-600" />
              <span className="text-xs font-bold tracking-wide text-blue-700">
                YOUR PERSONAL PROJECT DOCUMENTATION SPACE
              </span>
            </div>

            <h2 className="max-w-2xl text-5xl font-bold leading-[1.15] tracking-tight text-slate-900 lg:text-6xl">
              Every Project Has a Story.
              <span className="mt-2 block text-blue-600">
                Document Every Step.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-500">
              Manage your methodologies, document your development process,
              track your progress, and preserve every technical decision
              in one organized workspace.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="#features"
                className="flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-semibold text-white shadow-xl shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Explore Features
                <ArrowRight size={18} />
              </Link>

              <Link
                href="#workflow"
                className="rounded-xl border border-slate-200 bg-white px-7 py-4 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-600"
              >
                How It Works
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-7">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-blue-600" />
                <span className="text-xs font-medium text-slate-500">
                  Multi-project
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-blue-600" />
                <span className="text-xs font-medium text-slate-500">
                  Private workspace
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-blue-600" />
                <span className="text-xs font-medium text-slate-500">
                  PDF documentation
                </span>
              </div>
            </div>
          </div>

          {/* HERO PREVIEW */}
          <div className="relative">
            <div className="absolute -right-5 -top-5 h-full w-full rounded-3xl bg-blue-100/70" />

            <div className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl shadow-blue-100/70">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-blue-100 p-2.5">
                    <FolderKanban className="text-blue-600" size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">
                      Project Overview
                    </h3>
                    <p className="text-xs text-slate-400">
                      Your workspace at a glance
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-600">
                  Active
                </span>
              </div>

              <div className="rounded-xl bg-blue-50 p-5">
                <p className="text-xs font-semibold text-blue-600">
                  CURRENT PROJECT
                </p>
                <h3 className="mt-2 text-2xl font-bold text-slate-900">
                  Requify
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  AI-Based Requirement Analysis
                </p>
                <div className="mt-5 flex items-center gap-2">
                  <GitBranch size={15} className="text-blue-600" />
                  <span className="text-xs font-semibold text-blue-700">
                    Rapid Application Development
                  </span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                {[
                  { label: "Documents", value: "24", icon: FileText },
                  { label: "Completed Tasks", value: "18", icon: CheckCircle2 },
                  { label: "Code Notes", value: "12", icon: Code2 },
                  { label: "Open Issues", value: "03", icon: Bug },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-xl border border-slate-100 p-4"
                    >
                      <Icon size={19} className="text-blue-500" />
                      <p className="mt-3 text-2xl font-bold text-slate-800">
                        {item.value}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-slate-100 p-4">
                <div className="mb-3 flex justify-between">
                  <span className="text-xs font-semibold text-slate-600">
                    Documentation Progress
                  </span>
                  <span className="text-xs font-bold text-blue-600">
                    72%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-[72%] rounded-full bg-blue-600" />
                </div>
                <p className="mt-3 text-xs text-slate-400">
                  Keep documenting your progress.
                </p>
              </div>

              <p className="mt-5 text-center text-[10px] text-slate-400">
                ILLUSTRATIVE DASHBOARD PREVIEW
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-blue-600">
              Everything You Need
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Your Entire Project,
              <span className="text-blue-600"> Organized.</span>
            </h2>
            <p className="mt-5 leading-7 text-slate-500">
              From the first project idea to the final deployment,
              keep every part of your development journey documented.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-slate-100 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 transition group-hover:bg-blue-600">
                    <Icon
                      size={23}
                      className="text-blue-600 transition group-hover:text-white"
                    />
                  </div>
                  <h3 className="text-base font-bold text-slate-800">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section id="workflow" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-blue-600">
              Simple Workflow
            </span>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">
              One Workspace.
              <span className="text-blue-600"> Every Process.</span>
            </h2>
            <p className="mt-5 leading-7 text-slate-500">
              A structured way to manage and understand your entire
              software development process.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Create Your Project",
                description:
                  "Start a new project and define its identity, objectives, and development methodology.",
                icon: FolderKanban,
              },
              {
                number: "02",
                title: "Document Every Phase",
                description:
                  "Record requirements, designs, implementation, testing, and every important decision.",
                icon: BookOpenCheck,
              },
              {
                number: "03",
                title: "Track & Export",
                description:
                  "Monitor your progress and generate organized project documentation in PDF format.",
                icon: ChartNoAxesCombined,
              },
            ].map((step) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="relative text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
                    <Icon size={29} className="text-blue-600" />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-blue-500">
                    STEP {step.number}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-slate-800">
                    {step.title}
                  </h3>
                  <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-slate-500">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="about" className="bg-blue-50/70 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 md:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <div key={benefit.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
                    <Icon size={23} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-blue-600 px-8 py-16 text-center shadow-2xl shadow-blue-200 md:px-16">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <BookOpenCheck size={28} className="text-white" />
          </div>
          <h2 className="mx-auto mt-7 max-w-2xl text-3xl font-bold leading-tight text-white md:text-4xl">
            Start Documenting Your Development Journey.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-blue-100">
            Every idea, every line of code, every challenge, and
            every improvement deserves to be documented.
          </p>
          <Link
            href="#features"
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
          >
            Discover TA Notes
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-9 md:flex-row lg:px-10">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-2">
              <BookOpenCheck size={19} className="text-blue-600" />
            </div>
            <div>
              <p className="font-bold text-slate-800">TA Notes</p>
              <p className="text-xs text-slate-400">
                Project Documentation Workspace
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-400">
            Document your process. Understand your progress.
          </p>

          <p className="text-xs text-slate-400">
            © 2026 TA Notes. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
