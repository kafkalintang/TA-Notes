
"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Bug,
  CheckCircle2,
  Clock3,
  FileText,
  FolderKanban,
  FolderPlus,
  GitBranch,
  ListChecks,
  Plus,
  Sparkles,
} from "lucide-react";

const statistics = [
  {
    label: "Total Projects",
    value: "0",
    description: "Projects in your workspace",
    icon: FolderKanban,
  },
  {
    label: "Completed Tasks",
    value: "0",
    description: "Tasks successfully completed",
    icon: CheckCircle2,
  },
  {
    label: "Documentation",
    value: "0",
    description: "Documents created",
    icon: FileText,
  },
  {
    label: "Open Bugs",
    value: "0",
    description: "Issues waiting to be resolved",
    icon: Bug,
  },
];

const quickAccess = [
  {
    title: "Development Methodology",
    description: "Organize your project development approach.",
    icon: GitBranch,
    href: "/dashboard/methodology",
  },
  {
    title: "Documentation",
    description: "Keep your project documentation organized.",
    icon: BookOpen,
    href: "/dashboard/documentation",
  },
  {
    title: "Tasks & Milestones",
    description: "Manage your work and development progress.",
    icon: ListChecks,
    href: "/dashboard/tasks",
  },
  {
    title: "Testing & QA",
    description: "Document test cases and testing results.",
    icon: CheckCircle2,
    href: "/dashboard/testing",
  },
];

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-5">
      <h2 className="text-base font-semibold text-slate-800">
        {title}
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <div className="mx-auto max-w-[1600px] px-6 py-8 lg:px-9">

        {/* PAGE HEADER */}
        <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-400">
              <span>Workspace</span>
              <span>/</span>
              <span className="font-medium text-blue-600">
                Overview
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Overview
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage your projects and development documentation.
            </p>
          </div>

          <Link
            href="/dashboard/projects/new"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={17} />
            Create Project
          </Link>
        </div>

        {/* WELCOME BANNER */}
        <section className="relative mb-8 overflow-hidden rounded-2xl border border-blue-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-blue-50" />
          <div className="pointer-events-none absolute -bottom-24 right-32 h-48 w-48 rounded-full bg-sky-50" />

          <div className="relative z-10 max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-600">
              <Sparkles size={14} />
              Your personal development workspace
            </div>

            <h2 className="text-2xl font-bold leading-tight text-slate-900 sm:text-3xl">
              Welcome to your workspace.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
              A dedicated space to plan, document, develop, and
              evaluate your software projects from the beginning
              to completion.
            </p>

            <Link
              href="/dashboard/projects/new"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
            >
              Start your first project
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        {/* STATISTICS */}
        <section className="mb-10">
          <SectionHeading
            title="Workspace Statistics"
            description="An overview of your project activities and progress."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statistics.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon size={21} />
                    </div>

                    <span className="text-xs font-medium text-slate-400">
                      All time
                    </span>
                  </div>

                  <div className="mt-5">
                    <h3 className="text-3xl font-bold tracking-tight text-slate-900">
                      {item.value}
                    </h3>

                    <p className="mt-1 text-sm font-semibold text-slate-700">
                      {item.label}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* MAIN CONTENT */}
        <section className="mb-10">
          <SectionHeading
            title="Your Projects"
            description="Access and manage all your software development projects."
          />

          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <FolderPlus size={29} />
            </div>

            <h3 className="mt-5 text-lg font-semibold text-slate-800">
              No projects created yet
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Your projects will appear here once you create them.
              Start organizing your development journey in one place.
            </p>

            <Link
              href="/dashboard/projects/new"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Plus size={17} />
              Create your first project
            </Link>
          </div>
        </section>

        {/* QUICK ACCESS */}
        <section className="mb-10">
          <SectionHeading
            title="Quick Access"
            description="Navigate directly to your workspace tools."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {quickAccess.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-slate-800">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {item.description}
                    </p>
                  </div>

                  <ArrowRight
                    size={17}
                    className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        {/* ACTIVITY EMPTY STATE */}
        <section className="mb-5">
          <SectionHeading
            title="Recent Activity"
            description="Keep track of your latest workspace updates."
          />

          <div className="rounded-2xl border border-slate-200 bg-white p-7">
            <div className="flex flex-col items-center py-7 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 text-slate-400">
                <Activity size={22} />
              </div>

              <h3 className="mt-4 text-sm font-semibold text-slate-700">
                No activity recorded
              </h3>

              <p className="mt-1 max-w-sm text-xs leading-6 text-slate-400">
                Your project activities and updates will be
                displayed here when you start working.
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>TA Notes · Personal Project Documentation Workspace</p>

          <div className="flex items-center gap-2">
            <Clock3 size={13} />
            <span>Workspace Overview</span>
          </div>
        </footer>

      </div>
    </div>
  );
}
