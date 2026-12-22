"use client";

import Link from "next/link";
import {
  BookOpenCheck,
  LayoutDashboard,
  GitBranch,
  FileText,
  ListChecks,
  Code2,
  Bug,
  TestTube2,
  Database,
  FolderOpen,
  Search,
  Bell,
  ChevronDown,
  ChevronRight,
  Plus,
  ArrowUpRight,
  ArrowRight,
  Clock3,
  CheckCircle2,
  Circle,
  MoreHorizontal,
  CalendarDays,
  Activity,
  FolderKanban,
  Sparkles,
  Menu,
  Settings,
} from "lucide-react";

const navigation = [
  { name: "Overview", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Development Methodology", icon: GitBranch, href: "/dashboard/methodology" },
  { name: "Documentation", icon: FileText, href: "/dashboard/documentation" },
  { name: "Tasks & Milestones", icon: ListChecks, href: "/dashboard/tasks" },
  { name: "Code Notes", icon: Code2, href: "/dashboard/code-notes" },
  { name: "Bug Tracker", icon: Bug, href: "/dashboard/bugs" },
  { name: "Testing & QA", icon: TestTube2, href: "/dashboard/testing" },
  { name: "Database Notes", icon: Database, href: "/dashboard/database" },
  { name: "Project Files", icon: FolderOpen, href: "/dashboard/files" },
];

const activities = [
  {
    title: "Requirement Planning updated",
    detail: "Documentation · Requify",
    time: "Today, 10:42 AM",
    icon: FileText,
    color: "blue",
  },
  {
    title: "New task created",
    detail: "Implement requirement module",
    time: "Today, 09:30 AM",
    icon: ListChecks,
    color: "violet",
  },
  {
    title: "Code note added",
    detail: "Frontend architecture",
    time: "Yesterday, 04:15 PM",
    icon: Code2,
    color: "emerald",
  },
  {
    title: "Database design updated",
    detail: "Database Notes · Requify",
    time: "Yesterday, 02:20 PM",
    icon: Database,
    color: "orange",
  },
];

const tasks = [
  {
    title: "Create requirement module",
    project: "Requify",
    priority: "High",
    status: "In Progress",
    date: "Dec 23, 2026",
  },
  {
    title: "Design authentication API",
    project: "Requify",
    priority: "Medium",
    status: "To Do",
    date: "Dec 24, 2026",
  },
  {
    title: "Document database structure",
    project: "Requify",
    priority: "Low",
    status: "To Do",
    date: "Dec 25, 2026",
  },
];

const phases = [
  { name: "Requirement Planning", progress: 100, color: "bg-emerald-500", status: "Completed" },
  { name: "User Design", progress: 100, color: "bg-emerald-500", status: "Completed" },
  { name: "Rapid Construction", progress: 55, color: "bg-blue-600", status: "In Progress" },
  { name: "Cutover", progress: 0, color: "bg-slate-300", status: "Not Started" },
];

function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[270px] flex-col border-r border-slate-200 bg-white lg:flex">
      <div className="flex h-[78px] items-center gap-3 border-b border-slate-100 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-md shadow-blue-200">
          <BookOpenCheck size={22} className="text-white" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-slate-900">TA Notes</h1>
          <p className="text-[9px] font-semibold tracking-[2px] text-slate-400">
            PROJECT WORKSPACE
          </p>
        </div>
      </div>

      <div className="px-4 pt-7">
        <p className="mb-3 px-3 text-[10px] font-bold tracking-[2px] text-slate-400">
          WORKSPACE
        </p>

        <Link
          href="/dashboard"
          className="flex items-center gap-3 rounded-xl bg-blue-50 px-3 py-3 text-sm font-semibold text-blue-700"
        >
          <LayoutDashboard size={19} />
          Overview
        </Link>
      </div>

      <div className="px-4 pt-7">
        <div className="mb-3 flex items-center justify-between px-3">
          <p className="text-[10px] font-bold tracking-[2px] text-slate-400">
            PROJECT MANAGEMENT
          </p>
          <ChevronDown size={14} className="text-slate-400" />
        </div>

        <div className="space-y-1">
          {navigation.slice(1).map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-[12px] font-medium text-slate-500 transition hover:bg-slate-50 hover:text-blue-600"
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="mt-auto border-t border-slate-100 p-4">
        <Link
          href="/"
          className="mb-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-500 hover:bg-slate-50"
        >
          <ArrowUpRight size={18} />
          Back to Landing Page
        </Link>
        <button className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-slate-500 hover:bg-slate-50">
          <Settings size={18} />
          Settings
        </button>
        <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
            R
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-slate-800">My Workspace</p>
            <p className="text-[10px] text-slate-400">Personal Account</p>
          </div>
          <MoreHorizontal size={18} className="text-slate-400" />
        </div>
      </div>
    </aside>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconColor,
  iconBg,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-100">
      <div className="flex items-center justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBg}`}>
          <Icon size={21} className={iconColor} />
        </div>
        <MoreHorizontal size={19} className="text-slate-300" />
      </div>
      <p className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
        {value}
      </p>
      <p className="mt-1 text-sm font-semibold text-slate-700">{title}</p>
      <p className="mt-2 text-xs text-slate-400">{description}</p>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#F7F9FC]">
      <Sidebar />

      <div className="lg:pl-[270px]">
        {/* TOPBAR */}
        <header className="sticky top-0 z-30 flex h-[78px] items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur-xl md:px-9">
          <div className="flex items-center gap-3">
            <button aria-label="Open menu" className="rounded-lg border border-slate-200 p-2 text-slate-600 lg:hidden">
              <Menu size={20} />
            </button>
            <div>
              <p className="text-xs text-slate-400">Workspace / Overview</p>
              <h2 className="text-lg font-bold text-slate-900">Dashboard</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 md:flex">
              <Search size={16} className="text-slate-400" />
              <span className="text-xs text-slate-400">
                Search anything...
              </span>
              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-400">
                Ctrl K
              </span>
            </div>
            <button aria-label="Notifications" className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50">
              <Bell size={18} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-600" />
            </button>
            <div className="hidden items-center gap-2 border-l border-slate-200 pl-3 sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
                R
              </div>
              <div>
                <p className="text-xs font-bold text-slate-700">My Account</p>
                <p className="text-[10px] text-slate-400">Personal Workspace</p>
              </div>
              <ChevronDown size={15} className="text-slate-400" />
            </div>
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="mx-auto max-w-[1500px] space-y-8 p-5 md:p-9">
          {/* WELCOME */}
          <section className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-blue-600">
                <Sparkles size={15} />
                YOUR PERSONAL WORKSPACE
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                Welcome back!
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Keep your projects organized and document every development step.
              </p>
            </div>

            <button className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-100 transition hover:bg-blue-700">
              <Plus size={18} />
              Create Project
            </button>
          </section>

          {/* STATS */}
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              title="Total Projects"
              value="03"
              description="Across your workspace"
              icon={FolderKanban}
              iconColor="text-blue-600"
              iconBg="bg-blue-50"
            />
            <StatCard
              title="Documents"
              value="24"
              description="Documentation records"
              icon={FileText}
              iconColor="text-violet-600"
              iconBg="bg-violet-50"
            />
            <StatCard
              title="Completed Tasks"
              value="18"
              description="Tasks marked as done"
              icon={CheckCircle2}
              iconColor="text-emerald-600"
              iconBg="bg-emerald-50"
            />
            <StatCard
              title="Open Issues"
              value="03"
              description="Issues need attention"
              icon={Bug}
              iconColor="text-orange-600"
              iconBg="bg-orange-50"
            />
          </section>

          {/* PROJECT + PHASES */}
          <section className="grid gap-6 xl:grid-cols-[1.35fr_1fr]">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-400">
                    CURRENT PROJECT
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">
                    Requify
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    AI-Based Requirement Analysis Application
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600">
                  Active
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl bg-blue-50 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white">
                  <GitBranch size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-blue-800">
                    Development Methodology
                  </p>
                  <p className="mt-1 text-xs text-blue-600">
                    Rapid Application Development (RAD)
                  </p>
                </div>
                <span className="ml-auto rounded-lg bg-white px-3 py-1.5 text-[10px] font-semibold text-blue-600">
                  4 Phases
                </span>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-slate-800">
                    Methodology Progress
                  </p>
                  <p className="text-sm font-bold text-blue-600">64%</p>
                </div>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full w-[64%] rounded-full bg-blue-600" />
                </div>

                <div className="mt-5 space-y-4">
                  {phases.map((phase, index) => (
                    <div key={phase.name}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          {phase.progress === 100 ? (
                            <CheckCircle2 size={16} className="text-emerald-500" />
                          ) : (
                            <Circle size={16} className="text-slate-300" />
                          )}
                          <span className="text-xs font-semibold text-slate-700">
                            {index + 1}. {phase.name}
                          </span>
                        </div>
                        <span className="text-[10px] font-medium text-slate-400">
                          {phase.status}
                        </span>
                      </div>
                      <div className="ml-6 mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${phase.color}`}
                          style={{ width: `${phase.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* DOCUMENTATION SUMMARY */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">
                    Documentation Overview
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Your documentation status
                  </p>
                </div>
                <FileText size={20} className="text-blue-500" />
              </div>

              <div className="mt-7 flex items-center gap-6">
                <div className="relative flex h-32 w-32 shrink-0 items-center justify-center rounded-full"
                  style={{
                    background:
                      "conic-gradient(#2563eb 0% 72%, #e2e8f0 72% 100%)",
                  }}
                >
                  <div className="flex h-[104px] w-[104px] flex-col items-center justify-center rounded-full bg-white">
                    <span className="text-3xl font-bold text-slate-900">72%</span>
                    <span className="text-[10px] text-slate-400">Completed</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { label: "Completed", count: "18", color: "bg-emerald-500" },
                    { label: "In Progress", count: "04", color: "bg-blue-500" },
                    { label: "Not Started", count: "03", color: "bg-slate-300" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                      <div>
                        <p className="text-xs font-semibold text-slate-700">
                          {item.count}
                        </p>
                        <p className="text-[10px] text-slate-400">{item.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 rounded-xl bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-700">
                  Documentation Reminder
                </p>
                <p className="mt-2 text-xs leading-6 text-slate-500">
                  Keep your Rapid Construction documentation updated as you
                  implement new features.
                </p>
              </div>

              <Link
                href="/dashboard/documentation"
                className="mt-5 flex items-center justify-between text-xs font-bold text-blue-600 hover:text-blue-700"
              >
                View Documentation
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </section>

          {/* TASKS + ACTIVITY */}
          <section className="grid gap-6 xl:grid-cols-[1.35fr_1fr]">
            {/* TASK TABLE */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 p-6">
                <div>
                  <h3 className="font-bold text-slate-900">Recent Tasks</h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Your latest project activities
                  </p>
                </div>
                <Link
                  href="/dashboard/tasks"
                  className="text-xs font-bold text-blue-600 hover:underline"
                >
                  View All
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left">
                  <thead className="bg-slate-50">
                    <tr className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      <th className="px-6 py-4">Task</th>
                      <th className="px-4 py-4">Priority</th>
                      <th className="px-4 py-4">Status</th>
                      <th className="px-4 py-4">Due Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {tasks.map((task) => (
                      <tr key={task.title} className="hover:bg-slate-50">
                        <td className="px-6 py-4">
                          <p className="text-xs font-semibold text-slate-700">
                            {task.title}
                          </p>
                          <p className="mt-1 text-[10px] text-slate-400">
                            {task.project}
                          </p>
                        </td>
                        <td className="px-4 py-4">
                          <span className="text-[10px] font-semibold text-slate-600">
                            {task.priority}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                            task.status === "In Progress"
                              ? "bg-blue-50 text-blue-600"
                              : "bg-slate-100 text-slate-500"
                          }`}>
                            {task.status}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-4 text-[10px] text-slate-500">
                          {task.date}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-slate-100 px-6 py-4">
                <Link
                  href="/dashboard/tasks"
                  className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-500 hover:text-blue-600"
                >
                  Manage all tasks
                  <ChevronRight size={15} />
                </Link>
              </div>
            </div>

            {/* RECENT ACTIVITY */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">
                    Recent Activity
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Latest updates across your workspace
                  </p>
                </div>
                <Activity size={20} className="text-blue-500" />
              </div>

              <div className="mt-6 space-y-6">
                {activities.map((activity) => {
                  const Icon = activity.icon;

                  const colors: Record<string, string> = {
                    blue: "bg-blue-50 text-blue-600",
                    violet: "bg-violet-50 text-violet-600",
                    emerald: "bg-emerald-50 text-emerald-600",
                    orange: "bg-orange-50 text-orange-600",
                  };

                  return (
                    <div key={activity.title} className="flex gap-3">
                      <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${colors[activity.color]}`}>
                        <Icon size={17} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-slate-700">
                          {activity.title}
                        </p>
                        <p className="mt-1 text-[10px] text-slate-400">
                          {activity.detail}
                        </p>
                        <p className="mt-2 flex items-center gap-1 text-[10px] text-slate-400">
                          <Clock3 size={11} />
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* BOTTOM INFO */}
          <section className="flex flex-col justify-between gap-4 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-white p-3 shadow-sm">
                <CalendarDays size={22} className="text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-800">
                  Keep your project documentation up to date.
                </h3>
                <p className="mt-2 text-xs leading-6 text-slate-500">
                  Record every important decision, development activity,
                  and technical improvement.
                </p>
              </div>
            </div>
            <Link
              href="/dashboard/documentation"
              className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs font-bold text-white hover:bg-blue-700"
            >
              Open Documentation
              <ArrowRight size={15} />
            </Link>
          </section>

          <footer className="flex flex-col justify-between gap-2 border-t border-slate-200 pt-6 text-[11px] text-slate-400 sm:flex-row">
            <p>TA Notes · Project Documentation Workspace</p>
            <p>Document your process. Understand your progress.</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
