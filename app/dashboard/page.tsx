"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  FolderKanban,
  FileText,
  ListChecks,
  Activity,
  Plus,
  GitBranch,
  Code2,
  Bug,
  TestTube2,
  Database,
  FolderOpen,
  Sparkles,
  Clock3,
} from "lucide-react";

const statistics = [
  {
    label: "Total Projects",
    value: "0",
    description: "Projects in workspace",
    icon: FolderKanban,
    color: "blue",
  },
  {
    label: "Active Projects",
    value: "0",
    description: "Currently in development",
    icon: Activity,
    color: "indigo",
  },
  {
    label: "Documentation",
    value: "0",
    description: "Documents recorded",
    icon: FileText,
    color: "emerald",
  },
  {
    label: "Total Tasks",
    value: "0",
    description: "Tasks across projects",
    icon: ListChecks,
    color: "amber",
  },
];

const quickAccess = [
  {
    title: "Development Methodology",
    description: "Manage development phases and methodology.",
    icon: GitBranch,
    href: "/dashboard/methodology",
  },
  {
    title: "Documentation",
    description: "Organize project documentation.",
    icon: FileText,
    href: "/dashboard/documentation",
  },
  {
    title: "Tasks & Milestones",
    description: "Track project tasks and milestones.",
    icon: ListChecks,
    href: "/dashboard/tasks",
  },
  {
    title: "Code Notes",
    description: "Record technical notes and code references.",
    icon: Code2,
    href: "/dashboard/code-notes",
  },
  {
    title: "Bug Tracker",
    description: "Record bugs and their resolutions.",
    icon: Bug,
    href: "/dashboard/bugs",
  },
  {
    title: "Testing & QA",
    description: "Manage test cases and testing results.",
    icon: TestTube2,
    href: "/dashboard/testing",
  },
  {
    title: "Database Notes",
    description: "Document database structures.",
    icon: Database,
    href: "/dashboard/database",
  },
  {
    title: "Project Files",
    description: "Organize project-related files.",
    icon: FolderOpen,
    href: "/dashboard/files",
  },
];

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-8 py-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm text-slate-400">
              Workspace / Overview
            </p>

            <h1 className="text-2xl font-bold text-slate-900">
              Overview
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Your personal software project documentation workspace.
            </p>
          </div>

          <Link
            href="/dashboard/projects"
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={18} />
            New Project
          </Link>
        </div>

        {/* Welcome Banner */}
        <section className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 p-7 text-white">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-4 flex items-center gap-2 text-blue-100">
              <Sparkles size={17} />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Your Development Workspace
              </span>
            </div>

            <h2 className="text-2xl font-bold leading-tight">
              Plan, Build, Document, and Deliver.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100">
              Keep every stage of your software development journey
              organized in one workspace, from initial requirements
              to final testing and deployment.
            </p>

            <Link
              href="/dashboard/projects"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
            >
              Explore Projects
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-24 right-36 h-52 w-52 rounded-full border-[25px] border-white/10" />
        </section>

        {/* Statistics */}
        <section className="mb-8">
          <div className="mb-4">
            <h2 className="text-base font-bold text-slate-900">
              Workspace Summary
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              An overview of your project documentation.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statistics.map((item) => {
              const Icon = item.icon;

              const colorClasses = {
                blue: "bg-blue-50 text-blue-600",
                indigo: "bg-indigo-50 text-indigo-600",
                emerald: "bg-emerald-50 text-emerald-600",
                amber: "bg-amber-50 text-amber-600",
              };

              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-sm"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div
                      className={`rounded-xl p-3 ${colorClasses[item.color as keyof typeof colorClasses]}`}
                    >
                      <Icon size={21} />
                    </div>

                    <ArrowUpRight
                      size={17}
                      className="text-slate-300"
                    />
                  </div>

                  <p className="text-sm text-slate-500">
                    {item.label}
                  </p>

                  <h3 className="mt-1 text-2xl font-bold text-slate-900">
                    {item.value}
                  </h3>

                  <p className="mt-2 text-xs text-slate-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Project Overview */}
        <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-slate-900">
                Project Overview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Monitor your projects and their development progress.
              </p>
            </div>

            <Link
              href="/dashboard/projects"
              className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View All Projects
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 py-12 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <FolderKanban size={25} />
            </div>

            <h3 className="font-semibold text-slate-800">
              No projects available
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
              Create your first project to start monitoring its
              readiness and development progress.
            </p>

            <Link
              href="/dashboard/projects"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              <Plus size={16} />
              Create a Project
            </Link>
          </div>
        </section>

        {/* Quick Access and Activity */}
        <div className="grid gap-6 xl:grid-cols-3">

          {/* Quick Access */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 xl:col-span-2">
            <div className="mb-5">
              <h2 className="font-bold text-slate-900">
                Quick Access
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Quickly navigate to your workspace tools.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {quickAccess.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group flex items-start gap-3 rounded-xl border border-slate-100 p-4 transition hover:border-blue-200 hover:bg-blue-50/50"
                  >
                    <div className="rounded-xl bg-slate-100 p-2.5 text-slate-600 transition group-hover:bg-blue-100 group-hover:text-blue-600">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-semibold text-slate-800">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        {item.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-slate-300 transition group-hover:text-blue-600"
                    />
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Recent Activity */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-5">
              <h2 className="font-bold text-slate-900">
                Recent Activity
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your latest workspace updates.
              </p>
            </div>

            <div className="flex flex-col items-center py-10 text-center">
              <div className="mb-4 rounded-xl bg-slate-100 p-3 text-slate-400">
                <Clock3 size={23} />
              </div>

              <h3 className="text-sm font-semibold text-slate-700">
                No activity yet
              </h3>

              <p className="mt-2 max-w-xs text-xs leading-5 text-slate-400">
                Your project activities and updates will appear here.
              </p>
            </div>
          </section>

        </div>

        {/* Footer */}
        <div className="mt-8 border-t border-slate-200 pt-5 text-center">
          <p className="text-xs text-slate-400">
            TA Notes — Personal Project Documentation Workspace
          </p>
        </div>

      </div>
    </div>
  );
}
