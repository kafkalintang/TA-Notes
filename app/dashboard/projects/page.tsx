
"use client";

import Link from "next/link";
import {
  FolderKanban,
  Plus,
  Search,
  ArrowUpRight,
  CalendarDays,
  Layers,
  FolderOpen,
} from "lucide-react";
import { useState } from "react";

export default function ProjectsPage() {
  const [search, setSearch] = useState("");

  // Belum ada data project karena backend belum dihubungkan.
  const projects: {
    id: number;
    name: string;
    description: string;
    methodology: string;
    startDate: string;
    targetDate: string;
  }[] = [];

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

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
              Projects
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage and organize all your software development projects.
            </p>
          </div>

          <Link
            href="/dashboard/projects/new"
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Create Project
          </Link>
        </div>

        {/* Search and Summary */}
        <div className="mb-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <FolderKanban size={21} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Total Projects</p>
                <h2 className="text-2xl font-bold text-slate-900">
                  {projects.length}
                </h2>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <Layers size={21} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Methodologies</p>
                <h2 className="text-2xl font-bold text-slate-900">0</h2>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <FolderOpen size={21} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Project Workspace</p>
                <h2 className="text-2xl font-bold text-slate-900">0</h2>
              </div>
            </div>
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
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {/* Project List */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <FolderKanban size={30} />
            </div>

            <h2 className="text-lg font-semibold text-slate-900">
              {search ? "No projects found" : "No projects yet"}
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              {search
                ? "Try searching with another project name."
                : "Your projects will appear here after you create and save them."}
            </p>

            {!search && (
              <Link
                href="/dashboard/projects/new"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Plus size={17} />
                Create Your First Project
              </Link>
            )}
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                href={`/dashboard/projects/${project.id}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <FolderKanban size={22} />
                  </div>
                  <ArrowUpRight
                    size={19}
                    className="text-slate-400 group-hover:text-blue-600"
                  />
                </div>

                <h3 className="font-semibold text-slate-900">
                  {project.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                  {project.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
                  <Layers size={14} />
                  {project.methodology}
                </div>

                <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                  <CalendarDays size={14} />
                  {project.startDate} — {project.targetDate}
                </div>
              </Link>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
