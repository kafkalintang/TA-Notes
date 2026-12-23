
"use client";

import Link from "next/link";
import {
  FolderKanban,
  Plus,
  Search,
  ArrowUpRight,
  CalendarDays,
  Activity,
  CircleCheck,
  Clock3,
  Circle,
} from "lucide-react";
import { useState } from "react";

type Project = {
  id: number;
  name: string;
  description: string;
  methodology: string;
  status: string;
  readiness: number;
  startDate: string;
  targetDate: string;
  currentPhase: string;
  phases: {
    name: string;
    status: "completed" | "in-progress" | "not-started";
  }[];
};

export default function ProjectsPage() {
  const [search, setSearch] = useState("");

  // Data akan diisi dari backend setelah integrasi.
  const projects: Project[] = [];

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  function getPhaseIcon(status: Project["phases"][number]["status"]) {
    if (status === "completed") {
      return <CircleCheck size={16} className="text-emerald-600" />;
    }

    if (status === "in-progress") {
      return <Clock3 size={16} className="text-blue-600" />;
    }

    return <Circle size={16} className="text-slate-300" />;
  }

  function getPhaseLabel(status: Project["phases"][number]["status"]) {
    if (status === "completed") return "Completed";
    if (status === "in-progress") return "In Progress";
    return "Not Started";
  }

  return (
    <div className="min-h-screen bg-slate-50 px-8 py-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm text-slate-500">
              Workspace / Projects
            </p>

            <h1 className="text-2xl font-bold text-slate-900">
              My Projects
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Monitor project readiness, development progress, and milestones.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={18} />
            New Project
          </Link>
        </div>

        {/* Summary */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center gap-2 text-slate-500">
              <FolderKanban size={18} />
              <span className="text-sm">Total Projects</span>
            </div>
            <p className="text-2xl font-bold text-slate-900">
              {projects.length}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center gap-2 text-slate-500">
              <Activity size={18} />
              <span className="text-sm">In Progress</span>
            </div>
            <p className="text-2xl font-bold text-slate-900">
              {projects.filter((p) => p.status === "In Progress").length}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center gap-2 text-slate-500">
              <CircleCheck size={18} />
              <span className="text-sm">Completed</span>
            </div>
            <p className="text-2xl font-bold text-slate-900">
              {projects.filter((p) => p.status === "Completed").length}
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your projects..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Project Cards */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <FolderKanban size={30} />
            </div>

            <h2 className="text-lg font-semibold text-slate-900">
              {search ? "No projects found" : "Your workspace is empty"}
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              {search
                ? "Try another project name."
                : "Create a project to start documenting its development progress."}
            </p>

            {!search && (
              <Link
                href="/dashboard"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Plus size={17} />
                Create Project
              </Link>
            )}
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-2">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-md"
              >
                {/* Project Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                      <FolderKanban size={22} />
                    </div>

                    <div>
                      <h2 className="font-semibold text-slate-900">
                        {project.name}
                      </h2>

                      <p className="mt-1 text-xs text-slate-500">
                        {project.methodology}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                    {project.status}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-500">
                  {project.description}
                </p>

                {/* Readiness */}
                <div className="mt-6 border-t border-slate-100 pt-5">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-700">
                      Project Readiness
                    </span>

                    <span className="text-lg font-bold text-blue-600">
                      {project.readiness}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all"
                      style={{
                        width: `${Math.min(100, Math.max(0, project.readiness))}%`,
                      }}
                    />
                  </div>

                  <p className="mt-2 text-xs text-slate-400">
                    Overall project completion
                  </p>
                </div>

                {/* Development Progress */}
                <div className="mt-6 border-t border-slate-100 pt-5">
                  <h3 className="mb-4 text-sm font-semibold text-slate-800">
                    Development Progress
                  </h3>

                  <div className="space-y-3">
                    {project.phases.map((phase) => (
                      <div
                        key={phase.name}
                        className="flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-2">
                          {getPhaseIcon(phase.status)}
                          <span className="text-sm text-slate-600">
                            {phase.name}
                          </span>
                        </div>

                        <span className="text-xs text-slate-400">
                          {getPhaseLabel(phase.status)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Current Phase */}
                <div className="mt-5 rounded-xl bg-slate-50 p-4">
                  <p className="text-xs text-slate-400">
                    Current Development Stage
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {project.currentPhase}
                  </p>
                </div>

                {/* Timeline */}
                <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
                  <CalendarDays size={15} />
                  {project.startDate} — {project.targetDate}
                </div>

                {/* Detail */}
                <Link
                  href={`/dashboard/projects/${project.id}`}
                  className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  View Project Details
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
