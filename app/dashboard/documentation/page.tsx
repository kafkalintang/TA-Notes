
"use client";

import { useMemo, useState } from "react";
import {
  FileText,
  Plus,
  Search,
  Filter,
  FolderOpen,
  FileCheck2,
  Clock3,
  CircleDashed,
  CheckCircle2,
  X,
  MoreHorizontal,
  CalendarDays,
  ArrowUpRight,
  BookOpen,
  ClipboardList,
  PencilRuler,
  Code2,
  Bug,
  Rocket,
  Layers3,
} from "lucide-react";

type Category =
  | "Requirements"
  | "Analysis"
  | "Design"
  | "Development"
  | "Testing"
  | "Deployment"
  | "Other";

type DocumentStatus = "Draft" | "In Progress" | "Completed";

type DocumentItem = {
  id: number;
  title: string;
  description: string;
  category: Category;
  status: DocumentStatus;
  updatedAt: string;
};

const categories: {
  name: Category;
  description: string;
  icon: typeof FileText;
}[] = [
  {
    name: "Requirements",
    description: "Kebutuhan fungsional dan nonfungsional",
    icon: ClipboardList,
  },
  {
    name: "Analysis",
    description: "Analisis masalah dan sistem",
    icon: BookOpen,
  },
  {
    name: "Design",
    description: "Rancangan sistem dan antarmuka",
    icon: PencilRuler,
  },
  {
    name: "Development",
    description: "Dokumentasi proses implementasi",
    icon: Code2,
  },
  {
    name: "Testing",
    description: "Skenario dan hasil pengujian",
    icon: Bug,
  },
  {
    name: "Deployment",
    description: "Dokumentasi penerapan sistem",
    icon: Rocket,
  },
  {
    name: "Other",
    description: "Dokumen pendukung lainnya",
    icon: Layers3,
  },
];

const statusStyles: Record<DocumentStatus, string> = {
  Draft: "bg-slate-100 text-slate-600",
  "In Progress": "bg-blue-50 text-blue-700",
  Completed: "bg-emerald-50 text-emerald-700",
};

export default function DocumentationPage() {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<Category>("Requirements");
  const [status, setStatus] = useState<DocumentStatus>("Draft");

  const filteredDocuments = useMemo(() => {
    return documents.filter((document) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        document.title.toLowerCase().includes(keyword) ||
        document.description.toLowerCase().includes(keyword);

      const matchesCategory =
        selectedCategory === "All" ||
        document.category === selectedCategory;

      const matchesStatus =
        selectedStatus === "All" ||
        document.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [documents, search, selectedCategory, selectedStatus]);

  const completedCount = documents.filter(
    (document) => document.status === "Completed"
  ).length;

  const draftCount = documents.filter(
    (document) => document.status === "Draft"
  ).length;

  const inProgressCount = documents.filter(
    (document) => document.status === "In Progress"
  ).length;

  function handleAddDocument() {
    if (!title.trim()) return;

    const newDocument: DocumentItem = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      category,
      status,
      updatedAt: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    setDocuments((current) => [newDocument, ...current]);

    setTitle("");
    setDescription("");
    setCategory("Requirements");
    setStatus("Draft");
    setShowForm(false);
  }

  function closeForm() {
    setShowForm(false);
    setTitle("");
    setDescription("");
    setCategory("Requirements");
    setStatus("Draft");
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] px-6 py-8 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-400">
              <span>Workspace</span>
              <span>/</span>
              <span className="text-blue-600">Documentation</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Documentation
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Organize and manage your project documentation in one place.
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Document
          </button>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Documents"
            value={documents.length}
            icon={FileText}
            color="blue"
          />
          <StatCard
            title="Draft"
            value={draftCount}
            icon={CircleDashed}
            color="slate"
          />
          <StatCard
            title="In Progress"
            value={inProgressCount}
            icon={Clock3}
            color="amber"
          />
          <StatCard
            title="Completed"
            value={completedCount}
            icon={FileCheck2}
            color="green"
          />
        </div>

        {/* DOCUMENT CATEGORIES */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-800">
              Documentation Categories
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Group your documents based on the development process.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((item) => {
              const Icon = item.icon;
              const count = documents.filter(
                (document) => document.category === item.name
              ).length;

              const isSelected = selectedCategory === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() =>
                    setSelectedCategory(isSelected ? "All" : item.name)
                  }
                  className={`rounded-2xl border bg-white p-5 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
                    isSelected
                      ? "border-blue-500 ring-2 ring-blue-100"
                      : "border-slate-200"
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                      <Icon size={21} />
                    </div>

                    <span className="text-sm font-semibold text-slate-500">
                      {count} documents
                    </span>
                  </div>

                  <h3 className="font-semibold text-slate-800">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* DOCUMENT LIST */}
        <section className="rounded-2xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  All Documents
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  View and organize your documentation.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search documents..."
                    className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 sm:w-60"
                  />
                </div>

                <div className="relative">
                  <Filter
                    size={16}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <select
                    value={selectedStatus}
                    onChange={(event) => setSelectedStatus(event.target.value)}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm text-slate-600 outline-none focus:border-blue-400 sm:w-40"
                  >
                    <option value="All">All Status</option>
                    <option value="Draft">Draft</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>
            </div>

            {selectedCategory !== "All" && (
              <div className="mt-4 flex items-center gap-2 text-sm">
                <span className="text-slate-500">Category:</span>
                <span className="rounded-lg bg-blue-50 px-3 py-1 font-medium text-blue-700">
                  {selectedCategory}
                </span>
                <button
                  onClick={() => setSelectedCategory("All")}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X size={15} />
                </button>
              </div>
            )}
          </div>

          {filteredDocuments.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-16 text-center">
              <div className="mb-4 rounded-2xl bg-blue-50 p-5 text-blue-500">
                {search || selectedCategory !== "All" || selectedStatus !== "All" ? (
                  <Search size={30} />
                ) : (
                  <FolderOpen size={30} />
                )}
              </div>

              <h3 className="font-semibold text-slate-800">
                {documents.length === 0
                  ? "No documents yet"
                  : "No matching documents"}
              </h3>

              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                {documents.length === 0
                  ? "Start organizing your project by creating your first documentation."
                  : "Try changing your search keyword or filter to find a document."}
              </p>

              {documents.length === 0 && (
                <button
                  onClick={() => setShowForm(true)}
                  className="mt-5 flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  <Plus size={16} />
                  Create First Document
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredDocuments.map((document) => (
                <div
                  key={document.id}
                  className="flex flex-col justify-between gap-4 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:px-6"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                      <FileText size={21} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate font-semibold text-slate-800">
                        {document.title}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                        {document.description || "No description provided."}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-400">
                        <span className="rounded-md bg-slate-100 px-2 py-1 text-slate-600">
                          {document.category}
                        </span>

                        <span className="flex items-center gap-1">
                          <CalendarDays size={13} />
                          {document.updatedAt}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[document.status]}`}
                    >
                      {document.status}
                    </span>

                    <button
                      title="More options"
                      className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                      <MoreHorizontal size={19} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="border-t border-slate-100 px-6 py-4">
            <p className="text-xs text-slate-400">
              Showing {filteredDocuments.length} of {documents.length} documents
            </p>
          </div>
        </section>

        {/* INFORMATION */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
          <div className="rounded-lg bg-white p-2 text-blue-600">
            <BookOpen size={19} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Keep your project documentation organized
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Use categories to separate requirements, analysis, design,
              development, testing, and deployment documents. This makes
              project progress easier to review.
            </p>
          </div>
        </div>
      </div>

      {/* ADD DOCUMENT MODAL */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Create Document
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Add a new document to your workspace.
                </p>
              </div>

              <button
                onClick={closeForm}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Document Title <span className="text-red-500">*</span>
                </label>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Enter document title"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={3}
                  placeholder="Describe the purpose of this document..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(event) =>
                    setCategory(event.target.value as Category)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-400"
                >
                  {categories.map((item) => (
                    <option key={item.name} value={item.name}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(event) =>
                    setStatus(event.target.value as DocumentStatus)
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-400"
                >
                  <option value="Draft">Draft</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-5">
              <button
                onClick={closeForm}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={handleAddDocument}
                disabled={!title.trim()}
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Create Document
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: number;
  icon: typeof FileText;
  color: "blue" | "slate" | "amber" | "green";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    slate: "bg-slate-100 text-slate-600",
    amber: "bg-amber-50 text-amber-600",
    green: "bg-emerald-50 text-emerald-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">{value}</h3>
        </div>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}
