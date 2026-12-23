
"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Code2,
  FolderTree,
  FileCode2,
  Layers3,
  BookOpen,
  Terminal,
  Database,
  Globe,
  BrainCircuit,
  X,
  Trash2,
  Copy,
  Check,
  ChevronDown,
  ChevronRight,
  FileText,
  CalendarDays,
  Tag,
  MoreHorizontal,
  Braces,
  SearchCode,
} from "lucide-react";

type NoteCategory =
  | "Source Code"
  | "Folder Structure"
  | "Function & Algorithm"
  | "API & Integration"
  | "Configuration"
  | "Technical Decision"
  | "Other";

type CodeNote = {
  id: number;
  title: string;
  description: string;
  category: NoteCategory;
  language: string;
  code: string;
  tags: string[];
  createdAt: string;
};

const categories: {
  name: NoteCategory;
  description: string;
  icon: typeof Code2;
}[] = [
  {
    name: "Source Code",
    description: "Reusable code snippets and implementations",
    icon: FileCode2,
  },
  {
    name: "Folder Structure",
    description: "Project directories and file organization",
    icon: FolderTree,
  },
  {
    name: "Function & Algorithm",
    description: "Logic, functions, and algorithm explanations",
    icon: Braces,
  },
  {
    name: "API & Integration",
    description: "Endpoints, requests, and integrations",
    icon: Globe,
  },
  {
    name: "Configuration",
    description: "Environment and technology configurations",
    icon: Terminal,
  },
  {
    name: "Technical Decision",
    description: "Technical choices and their reasoning",
    icon: BrainCircuit,
  },
  {
    name: "Other",
    description: "Additional technical notes",
    icon: Layers3,
  },
];

const languages = [
  "Plain Text",
  "TypeScript",
  "JavaScript",
  "Python",
  "PHP",
  "SQL",
  "HTML",
  "CSS",
  "JSON",
  "Bash",
  "Other",
];

export default function CodeNotesPage() {
  const [notes, setNotes] = useState<CodeNote[]>([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedNote, setSelectedNote] = useState<CodeNote | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [copied, setCopied] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<NoteCategory>("Source Code");
  const [language, setLanguage] = useState("TypeScript");
  const [code, setCode] = useState("");
  const [tagsInput, setTagsInput] = useState("");

  const filteredNotes = useMemo(() => {
    const keyword = search.toLowerCase();

    return notes.filter((note) => {
      const matchesSearch =
        note.title.toLowerCase().includes(keyword) ||
        note.description.toLowerCase().includes(keyword) ||
        note.tags.some((tag) => tag.toLowerCase().includes(keyword));

      const matchesCategory =
        selectedCategory === "All" ||
        note.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [notes, search, selectedCategory]);

  const totalCodeNotes = notes.length;

  const sourceCodeCount = notes.filter(
    (note) => note.category === "Source Code"
  ).length;

  const structureCount = notes.filter(
    (note) => note.category === "Folder Structure"
  ).length;

  const technicalNotesCount = notes.filter(
    (note) =>
      note.category === "Function & Algorithm" ||
      note.category === "Technical Decision"
  ).length;

  function resetForm() {
    setTitle("");
    setDescription("");
    setCategory("Source Code");
    setLanguage("TypeScript");
    setCode("");
    setTagsInput("");
  }

  function closeForm() {
    setShowForm(false);
    resetForm();
  }

  function addNote() {
    if (!title.trim()) return;

    const tags = tagsInput
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    const newNote: CodeNote = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      category,
      language,
      code,
      tags,
      createdAt: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };

    setNotes((current) => [newNote, ...current]);
    closeForm();
  }

  function deleteNote(id: number) {
    setNotes((current) => current.filter((note) => note.id !== id));

    if (selectedNote?.id === id) {
      setSelectedNote(null);
    }
  }

  async function copyCode(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] px-6 py-8 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-400">
              <span>Development</span>
              <span>/</span>
              <span className="text-blue-600">Code Notes</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Code Notes
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Document your source code, technical knowledge, and development decisions.
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Code Note
          </button>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Notes"
            value={totalCodeNotes}
            icon={Code2}
            color="blue"
          />

          <StatCard
            title="Source Code"
            value={sourceCodeCount}
            icon={FileCode2}
            color="green"
          />

          <StatCard
            title="Folder Structures"
            value={structureCount}
            icon={FolderTree}
            color="purple"
          />

          <StatCard
            title="Technical Notes"
            value={technicalNotesCount}
            icon={BookOpen}
            color="amber"
          />
        </div>

        {/* CATEGORY SECTION */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-800">
              Note Categories
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Organize technical information by its purpose.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((item) => {
              const Icon = item.icon;
              const count = notes.filter(
                (note) => note.category === item.name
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

                    <span className="text-xs font-semibold text-slate-400">
                      {count} notes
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

        {/* NOTES LIST */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Technical Notes
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your saved code snippets and technical references.
              </p>
            </div>

            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search code notes..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 sm:w-64"
              />
            </div>
          </div>

          {filteredNotes.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-16 text-center">
              <div className="mb-4 rounded-2xl bg-blue-50 p-5 text-blue-500">
                <SearchCode size={30} />
              </div>

              <h3 className="font-semibold text-slate-800">
                {notes.length === 0
                  ? "No code notes yet"
                  : "No matching notes found"}
              </h3>

              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                {notes.length === 0
                  ? "Start documenting your technical knowledge by creating your first code note."
                  : "Try another keyword or select a different category."}
              </p>

              {notes.length === 0 && (
                <button
                  onClick={() => setShowForm(true)}
                  className="mt-5 flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <Plus size={16} />
                  Create First Note
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredNotes.map((note) => (
                <div
                  key={note.id}
                  className="flex flex-col justify-between gap-4 p-5 transition hover:bg-slate-50 sm:flex-row sm:items-center sm:px-6"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                      <FileCode2 size={21} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-semibold text-slate-800">
                        {note.title}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                        {note.description || "No description provided."}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
                          {note.category}
                        </span>

                        <span className="rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
                          {note.language}
                        </span>

                        <span className="flex items-center gap-1 text-xs text-slate-400">
                          <CalendarDays size={12} />
                          {note.createdAt}
                        </span>
                      </div>

                      {note.tags.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {note.tags.map((tag, index) => (
                            <span
                              key={`${tag}-${index}`}
                              className="flex items-center gap-1 text-xs text-slate-400"
                            >
                              <Tag size={11} />
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <button
                      onClick={() => setSelectedNote(note)}
                      className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-300 hover:text-blue-600"
                    >
                      View Note
                      <ChevronRight size={14} />
                    </button>

                    <button
                      onClick={() => deleteNote(note.id)}
                      title="Delete note"
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="border-t border-slate-100 px-6 py-4">
            <p className="text-xs text-slate-400">
              Showing {filteredNotes.length} of {notes.length} notes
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
              Build your technical knowledge base
            </h3>

            <p className="mt-1 text-sm leading-6 text-slate-600">
              Record how your code works, why technical decisions were made,
              and how different components interact. These notes can help
              during maintenance, debugging, and project documentation.
            </p>
          </div>
        </div>
      </div>

      {/* ADD NOTE MODAL */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  Create Code Note
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Save a technical reference or code snippet.
                </p>
              </div>

              <button
                onClick={closeForm}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <FormField label="Note Title" required>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Enter note title"
                  className="form-input"
                />
              </FormField>

              <FormField label="Description">
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={2}
                  placeholder="Explain what this note is about..."
                  className="form-input resize-none"
                />
              </FormField>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField label="Category">
                  <select
                    value={category}
                    onChange={(event) =>
                      setCategory(event.target.value as NoteCategory)
                    }
                    className="form-input"
                  >
                    {categories.map((item) => (
                      <option key={item.name} value={item.name}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Programming Language">
                  <select
                    value={language}
                    onChange={(event) => setLanguage(event.target.value)}
                    className="form-input"
                  >
                    {languages.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </FormField>
              </div>

              <FormField label="Code or Technical Content">
                <textarea
                  value={code}
                  onChange={(event) => setCode(event.target.value)}
                  rows={9}
                  spellCheck={false}
                  placeholder="// Write your code or technical explanation here..."
                  className="form-input resize-y font-mono text-xs leading-6"
                />
              </FormField>

              <FormField label="Tags">
                <input
                  value={tagsInput}
                  onChange={(event) => setTagsInput(event.target.value)}
                  placeholder="Example: authentication, frontend, API"
                  className="form-input"
                />

                <p className="mt-1 text-xs text-slate-400">
                  Separate each tag with a comma.
                </p>
              </FormField>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-5">
              <button
                onClick={closeForm}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={addNote}
                disabled={!title.trim()}
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Save Note
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW NOTE MODAL */}
      {selectedNote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <span className="rounded-md bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700">
                  {selectedNote.category}
                </span>

                <h2 className="mt-3 text-xl font-bold text-slate-800">
                  {selectedNote.title}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {selectedNote.description}
                </p>
              </div>

              <button
                onClick={() => setSelectedNote(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span className="rounded-md bg-slate-100 px-3 py-1.5">
                  {selectedNote.language}
                </span>

                <span className="flex items-center gap-1">
                  <CalendarDays size={13} />
                  {selectedNote.createdAt}
                </span>
              </div>

              {selectedNote.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {selectedNote.tags.map((tag, index) => (
                    <span
                      key={`${tag}-${index}`}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#0f172a]">
                <div className="flex items-center justify-between border-b border-slate-700 px-4 py-3">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Terminal size={15} />
                    {selectedNote.language}
                  </div>

                  <button
                    onClick={() => copyCode(selectedNote.code)}
                    className="flex items-center gap-2 rounded-lg bg-slate-700 px-3 py-1.5 text-xs text-white hover:bg-slate-600"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>

                <pre className="overflow-x-auto p-5 text-xs leading-7 text-blue-100">
                  <code>
                    {selectedNote.code || "No code or content provided."}
                  </code>
                </pre>
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-100 px-6 py-5">
              <button
                onClick={() => setSelectedNote(null)}
                className="rounded-xl bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .form-input {
          width: 100%;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 12px 14px;
          font-size: 13px;
          color: #334155;
          outline: none;
          background: white;
        }

        .form-input:focus {
          border-color: #60a5fa;
        }
      `}</style>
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
  icon: typeof Code2;
  color: "blue" | "green" | "purple" | "amber";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    purple: "bg-violet-50 text-violet-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-800">
            {value}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function FormField({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}
