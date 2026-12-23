
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpenCheck,
  LayoutDashboard,
  FolderKanban,
  GitBranch,
  FileText,
  ListChecks,
  Code2,
  Bug,
  TestTube2,
  Database,
  FolderOpen,
} from "lucide-react";

const menus = [
  {
    label: "Workspace",
    items: [
      {
        name: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        name: "Projects",
        href: "/dashboard/projects",
        icon: FolderKanban,
      },
      {
        name: "Development Methodology",
        href: "/dashboard/methodology",
        icon: GitBranch,
      },
      {
        name: "Documentation",
        href: "/dashboard/documentation",
        icon: FileText,
      },
      {
        name: "Tasks & Milestones",
        href: "/dashboard/tasks",
        icon: ListChecks,
      },
    ],
  },
  {
    label: "Development",
    items: [
      {
        name: "Code Notes",
        href: "/dashboard/code-notes",
        icon: Code2,
      },
      {
        name: "Bug Tracker",
        href: "/dashboard/bugs",
        icon: Bug,
      },
      {
        name: "Testing & QA",
        href: "/dashboard/testing",
        icon: TestTube2,
      },
      {
        name: "Database Notes",
        href: "/dashboard/database",
        icon: Database,
      },
      {
        name: "Project Files",
        href: "/dashboard/files",
        icon: FolderOpen,
      },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-200 bg-white">

      {/* Brand */}
      <div className="flex h-20 shrink-0 items-center gap-3 border-b border-slate-100 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
          <BookOpenCheck size={22} />
        </div>

        <div>
          <h1 className="text-lg font-bold text-slate-800">
            TA Notes
          </h1>
          <p className="text-xs text-slate-400">
            Project Workspace
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
        {menus.map((group) => (
          <div key={group.label}>
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
              {group.label}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                const isActive =
                  item.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-blue-50 text-blue-600"
                        : "text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                    }`}
                  >
                    <Icon size={18} />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="shrink-0 border-t border-slate-100 p-4">
        <p className="text-xs text-slate-400">
          Personal Project Workspace
        </p>
        <p className="mt-1 text-xs font-medium text-slate-600">
          TA Notes v1.0
        </p>
      </div>
    </aside>
  );
}
