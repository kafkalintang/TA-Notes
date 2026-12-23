
"use client";

import { useMemo, useRef, useState } from "react";
import {
  FolderOpen,
  Folder,
  FileText,
  FileCode2,
  FileImage,
  FileSpreadsheet,
  FileArchive,
  File,
  Plus,
  Search,
  Upload,
  Download,
  Eye,
  Pencil,
  Trash2,
  X,
  MoreHorizontal,
  Grid2X2,
  List,
  Filter,
  Clock3,
  HardDrive,
  Tag,
  ChevronRight,
  ExternalLink,
  Link2,
  FileCheck2,
  BookOpen,
  SearchX,
  FolderPlus,
  CloudUpload,
  FileUp,
  CircleHelp,
} from "lucide-react";

type FileCategory =
  | "Requirements"
  | "Design"
  | "Documentation"
  | "Source Code"
  | "Testing"
  | "Database"
  | "Deployment"
  | "Other";

type ProjectFile = {
  id: number;
  name: string;
  description: string;
  category: FileCategory;
  fileType: string;
  fileSize: string;
  version: string;
  location: string;
  tags: string;
  notes: string;
  createdAt: string;
  file?: File;
};

const categories: FileCategory[] = [
  "Requirements",
  "Design",
  "Documentation",
  "Source Code",
  "Testing",
  "Database",
  "Deployment",
  "Other",
];

const categoryColors: Record<FileCategory, string> = {
  Requirements: "bg-violet-50 text-violet-700",
  Design: "bg-pink-50 text-pink-700",
  Documentation: "bg-sky-50 text-sky-700",
  "Source Code": "bg-indigo-50 text-indigo-700",
  Testing: "bg-emerald-50 text-emerald-700",
  Database: "bg-amber-50 text-amber-700",
  Deployment: "bg-orange-50 text-orange-700",
  Other: "bg-slate-100 text-slate-600",
};

type ViewMode = "grid" | "list";

export default function ProjectFilesPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [files, setFiles] = useState<ProjectFile[]>([]);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const [showModal, setShowModal] = useState(false);
  const [showDetail, setShowDetail] = useState<ProjectFile | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    category: "Documentation" as FileCategory,
    version: "1.0",
    location: "",
    tags: "",
    notes: "",
  });

  const filteredFiles = useMemo(() => {
    return files.filter((item) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        item.name.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword) ||
        item.tags.toLowerCase().includes(keyword);

      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [files, search, activeCategory]);

  const totalSize = files.reduce((total, item) => {
    const bytes = item.file?.size ?? 0;
    return total + bytes;
  }, 0);

  const categoryCounts = categories.map((category) => ({
    name: category,
    count: files.filter((item) => item.category === category).length,
  }));

  function formatSize(bytes: number) {
    if (bytes === 0) return "0 Bytes";

    const units = ["Bytes", "KB", "MB", "GB"];
    const index = Math.floor(Math.log(bytes) / Math.log(1024));

    return `${(bytes / Math.pow(1024, index)).toFixed(2)} ${units[index]}`;
  }

  function getFileIcon(fileType: string) {
    const type = fileType.toLowerCase();

    if (["pdf", "doc", "docx", "txt", "md"].includes(type)) {
      return FileText;
    }

    if (["js", "jsx", "ts", "tsx", "html", "css", "json", "php", "py"].includes(type)) {
      return FileCode2;
    }

    if (["png", "jpg", "jpeg", "svg", "webp"].includes(type)) {
      return FileImage;
    }

    if (["xls", "xlsx", "csv"].includes(type)) {
      return FileSpreadsheet;
    }

    if (["zip", "rar", "7z"].includes(type)) {
      return FileArchive;
    }

    return File;
  }

  function getFileExtension(fileName: string) {
    const parts = fileName.split(".");
    return parts.length > 1 ? parts.pop()?.toLowerCase() || "file" : "file";
  }

  function resetForm() {
    setForm({
      name: "",
      description: "",
      category: "Documentation",
      version: "1.0",
      location: "",
      tags: "",
      notes: "",
    });
    setSelectedFile(null);
    setEditingId(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function openAddModal() {
    resetForm();
    setShowModal(true);
  }

  function openEditModal(item: ProjectFile) {
    setForm({
      name: item.name,
      description: item.description,
      category: item.category,
      version: item.version,
      location: item.location,
      tags: item.tags,
      notes: item.notes,
    });

    setEditingId(item.id);
    setSelectedFile(item.file ?? null);
    setShowModal(true);
  }

  function handleFileSelection(file: File | null) {
    if (!file) return;

    setSelectedFile(file);

    if (!form.name.trim()) {
      setForm((prev) => ({
        ...prev,
        name: file.name,
      }));
    }
  }

  function saveFile() {
    if (!form.name.trim()) return;

    const fileType = selectedFile
      ? getFileExtension(selectedFile.name)
      : editingId !== null
      ? files.find((item) => item.id === editingId)?.fileType || "link"
      : "link";

    const fileSize = selectedFile
      ? formatSize(selectedFile.size)
      : editingId !== null
      ? files.find((item) => item.id === editingId)?.fileSize || "-"
      : "-";

    const existingFile =
      editingId !== null
        ? files.find((item) => item.id === editingId)
        : undefined;

    const newItem: ProjectFile = {
      id: editingId ?? Date.now(),
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category,
      fileType,
      fileSize,
      version: form.version.trim() || "1.0",
      location: form.location.trim(),
      tags: form.tags.trim(),
      notes: form.notes.trim(),
      createdAt: existingFile?.createdAt ?? new Date().toLocaleDateString("id-ID"),
      file: selectedFile ?? existingFile?.file,
    };

    if (editingId !== null) {
      setFiles((prev) =>
        prev.map((item) => (item.id === editingId ? newItem : item))
      );
    } else {
      setFiles((prev) => [newItem, ...prev]);
    }

    setShowModal(false);
    resetForm();
  }

  function deleteFile(id: number) {
    if (!confirm("Are you sure you want to delete this file record?")) return;

    setFiles((prev) => prev.filter((item) => item.id !== id));

    if (showDetail?.id === id) {
      setShowDetail(null);
    }
  }

  function downloadFile(item: ProjectFile) {
    if (!item.file) {
      alert("File fisik belum tersedia. Ini hanya catatan lokasi atau referensi file.");
      return;
    }

    const url = URL.createObjectURL(item.file);
    const link = document.createElement("a");

    link.href = url;
    link.download = item.file.name;
    link.click();

    URL.revokeObjectURL(url);
  }

  function openFile(item: ProjectFile) {
    if (!item.file) {
      setShowDetail(item);
      return;
    }

    const url = URL.createObjectURL(item.file);
    window.open(url, "_blank", "noopener,noreferrer");

    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  const stats = [
    {
      label: "Total Files",
      value: files.length,
      icon: FolderOpen,
    },
    {
      label: "Categories Used",
      value: categoryCounts.filter((item) => item.count > 0).length,
      icon: Tag,
    },
    {
      label: "Storage Size",
      value: formatSize(totalSize),
      icon: HardDrive,
    },
    {
      label: "Latest Added",
      value: files.length
        ? files[0].createdAt
        : "-",
      icon: Clock3,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50/70 px-5 py-8 md:px-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Header */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-400">
              <span>Workspace</span>
              <ChevronRight size={14} />
              <span className="text-sky-600">Project Files</span>
            </div>

            <h1 className="text-2xl font-bold text-slate-800">
              Project Files
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Keep your project resources, documents, and technical files organized.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
          >
            <Plus size={17} />
            Add File
          </button>
        </div>

        {/* Information Banner */}
        <div className="flex items-start gap-4 rounded-2xl border border-sky-100 bg-sky-50/70 p-5">
          <div className="rounded-xl bg-white p-3 text-sky-600">
            <FolderOpen size={22} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-sky-900">
              Your Project File Library
            </h3>
            <p className="mt-1 max-w-3xl text-sm leading-6 text-sky-700">
              Organize important files from requirements, system design,
              development, testing, and deployment in one workspace.
            </p>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-slate-500">
                    {stat.label}
                  </p>
                  <div className="rounded-xl bg-sky-50 p-2.5 text-sky-600">
                    <Icon size={18} />
                  </div>
                </div>

                <p className="truncate text-2xl font-bold text-slate-800">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="grid gap-6 lg:grid-cols-[250px_1fr]">

          {/* Sidebar Categories */}
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-800">
                Categories
              </h3>
              <Folder size={17} className="text-slate-400" />
            </div>

            <div className="space-y-1">
              <button
                onClick={() => setActiveCategory("All")}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm transition ${
                  activeCategory === "All"
                    ? "bg-sky-50 font-semibold text-sky-700"
                    : "text-slate-500 hover:bg-slate-50"
                }`}
              >
                <span className="flex items-center gap-3">
                  <FolderOpen size={17} />
                  All Files
                </span>
                <span className="text-xs">{files.length}</span>
              </button>

              {categoryCounts.map((item) => (
                <button
                  key={item.name}
                  onClick={() => setActiveCategory(item.name)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm transition ${
                    activeCategory === item.name
                      ? "bg-sky-50 font-semibold text-sky-700"
                      : "text-slate-500 hover:bg-slate-50"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Folder size={16} />
                    {item.name}
                  </span>
                  <span className="text-xs">{item.count}</span>
                </button>
              ))}
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <div className="rounded-xl bg-slate-50 p-4">
                <div className="mb-2 flex items-center gap-2 text-slate-500">
                  <HardDrive size={16} />
                  <span className="text-xs font-semibold">
                    Storage Overview
                  </span>
                </div>
                <p className="text-lg font-bold text-slate-800">
                  {formatSize(totalSize)}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Total file size recorded
                </p>
              </div>
            </div>
          </aside>

          {/* File Content */}
          <section className="min-w-0 rounded-2xl border border-slate-200 bg-white">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h3 className="font-semibold text-slate-800">
                    {activeCategory === "All" ? "All Project Files" : activeCategory}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {filteredFiles.length} file records found
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`rounded-lg p-2 ${
                      viewMode === "grid"
                        ? "bg-sky-50 text-sky-600"
                        : "text-slate-400 hover:bg-slate-50"
                    }`}
                    title="Grid view"
                  >
                    <Grid2X2 size={18} />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`rounded-lg p-2 ${
                      viewMode === "list"
                        ? "bg-sky-50 text-sky-600"
                        : "text-slate-400 hover:bg-slate-50"
                    }`}
                    title="List view"
                  >
                    <List size={19} />
                  </button>
                </div>
              </div>

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search files, descriptions, or tags..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-sky-400 focus:bg-white"
                />
              </div>
            </div>

            {filteredFiles.length === 0 ? (
              <div className="flex flex-col items-center px-5 py-16 text-center">
                <div className="mb-4 rounded-2xl bg-slate-50 p-5 text-slate-400">
                  {search ? <SearchX size={32} /> : <FolderOpen size={32} />}
                </div>

                <h3 className="font-semibold text-slate-700">
                  {search
                    ? "No matching files found"
                    : activeCategory === "All"
                    ? "Your file library is empty"
                    : `No ${activeCategory} files yet`}
                </h3>

                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">
                  {search
                    ? "Try searching with another keyword."
                    : "Add your first project file or create a file reference to start organizing your resources."}
                </p>

                {!search && (
                  <button
                    onClick={openAddModal}
                    className="mt-5 flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
                  >
                    <Plus size={16} />
                    Add File
                  </button>
                )}
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid gap-4 p-5 sm:grid-cols-2 xl:grid-cols-3">
                {filteredFiles.map((item) => {
                  const Icon = getFileIcon(item.fileType);

                  return (
                    <div
                      key={item.id}
                      className="group rounded-2xl border border-slate-200 p-4 transition hover:border-sky-200 hover:shadow-sm"
                    >
                      <div className="mb-4 flex items-start justify-between">
                        <div className="rounded-xl bg-sky-50 p-3 text-sky-600">
                          <Icon size={22} />
                        </div>

                        <div className="relative">
                          <button
                            onClick={() => openEditModal(item)}
                            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                            title="Edit file record"
                          >
                            <Pencil size={16} />
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => setShowDetail(item)}
                        className="block w-full text-left"
                      >
                        <h4 className="truncate text-sm font-semibold text-slate-800">
                          {item.name}
                        </h4>
                        <p className="mt-2 line-clamp-2 min-h-10 text-xs leading-5 text-slate-400">
                          {item.description || "No description provided."}
                        </p>
                      </button>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-md px-2 py-1 text-[10px] font-semibold ${categoryColors[item.category]}`}
                        >
                          {item.category}
                        </span>
                        <span className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium uppercase text-slate-500">
                          {item.fileType}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                        <div className="text-xs text-slate-400">
                          <p>{item.fileSize}</p>
                          <p className="mt-1">Version {item.version}</p>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => openFile(item)}
                            className="rounded-lg p-2 text-slate-400 hover:bg-sky-50 hover:text-sky-600"
                            title="Open"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            onClick={() => downloadFile(item)}
                            className="rounded-lg p-2 text-slate-400 hover:bg-sky-50 hover:text-sky-600"
                            title="Download"
                          >
                            <Download size={16} />
                          </button>
                          <button
                            onClick={() => deleteFile(item.id)}
                            className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredFiles.map((item) => {
                  const Icon = getFileIcon(item.fileType);

                  return (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="rounded-xl bg-sky-50 p-3 text-sky-600">
                          <Icon size={21} />
                        </div>

                        <div className="min-w-0">
                          <h4 className="truncate text-sm font-semibold text-slate-800">
                            {item.name}
                          </h4>
                          <p className="mt-1 truncate text-xs text-slate-400">
                            {item.description || "No description provided."}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-md px-2 py-1 text-[10px] font-semibold ${categoryColors[item.category]}`}
                            >
                              {item.category}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              Version {item.version}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3 sm:justify-end">
                        <span className="text-xs text-slate-400">
                          {item.fileSize}
                        </span>

                        <button
                          onClick={() => setShowDetail(item)}
                          className="rounded-lg p-2 text-slate-400 hover:bg-sky-50 hover:text-sky-600"
                        >
                          <Eye size={16} />
                        </button>
                        <button
                          onClick={() => openEditModal(item)}
                          className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => deleteFile(item.id)}
                          className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* Tips */}
        <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-4">
          <div className="flex items-start gap-3">
            <CircleHelp size={18} className="mt-0.5 shrink-0 text-sky-600" />
            <div>
              <p className="text-sm font-semibold text-sky-800">
                File organization tip
              </p>
              <p className="mt-1 text-xs leading-5 text-sky-700">
                Use consistent file names and version numbers. Group documents
                by their development phase to make project documentation easier
                to maintain.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Add / Edit File Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4">
              <div>
                <h3 className="font-semibold text-slate-800">
                  {editingId !== null ? "Edit File" : "Add Project File"}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Add a file or record a file reference.
                </p>
              </div>
              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-600">
                  Upload File
                </label>

                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={(e) =>
                    handleFileSelection(e.target.files?.[0] ?? null)
                  }
                  className="hidden"
                />

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 px-5 py-7 text-center transition hover:border-sky-300 hover:bg-sky-50/40"
                >
                  <div className="mb-3 rounded-xl bg-sky-50 p-3 text-sky-600">
                    <CloudUpload size={24} />
                  </div>

                  <p className="text-sm font-semibold text-slate-700">
                    {selectedFile ? selectedFile.name : "Click to upload a file"}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {selectedFile
                      ? formatSize(selectedFile.size)
                      : "Or add a reference without uploading a file"}
                  </p>
                </button>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-600">
                  File Name *
                </label>
                <input
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="e.g. Software Requirements Specification"
                  className="file-input"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-600">
                  Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  rows={2}
                  placeholder="Describe the purpose of this file..."
                  className="file-input"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-slate-600">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        category: e.target.value as FileCategory,
                      })
                    }
                    className="file-input"
                  >
                    {categories.map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold text-slate-600">
                    Version
                  </label>
                  <input
                    value={form.version}
                    onChange={(e) =>
                      setForm({ ...form, version: e.target.value })
                    }
                    placeholder="1.0"
                    className="file-input"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-600">
                  File Location / Reference
                </label>
                <input
                  value={form.location}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                  placeholder="e.g. /docs/requirements/"
                  className="file-input"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-600">
                  Tags
                </label>
                <input
                  value={form.tags}
                  onChange={(e) =>
                    setForm({ ...form, tags: e.target.value })
                  }
                  placeholder="e.g. SRS, final, approved"
                  className="file-input"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-600">
                  Additional Notes
                </label>
                <textarea
                  value={form.notes}
                  onChange={(e) =>
                    setForm({ ...form, notes: e.target.value })
                  }
                  rows={3}
                  placeholder="Additional information..."
                  className="file-input"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  onClick={saveFile}
                  disabled={!form.name.trim()}
                  className="rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Save File
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* File Detail Modal */}
      {showDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <h3 className="font-semibold text-slate-800">File Details</h3>
              <button
                onClick={() => setShowDetail(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-sky-50 p-4 text-sky-600">
                  {(() => {
                    const Icon = getFileIcon(showDetail.fileType);
                    return <Icon size={25} />;
                  })()}
                </div>

                <div className="min-w-0">
                  <h4 className="break-words font-semibold text-slate-800">
                    {showDetail.name}
                  </h4>
                  <p className="mt-1 text-xs text-slate-400">
                    {showDetail.fileType.toUpperCase()} · {showDetail.fileSize}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <DetailField label="Category" value={showDetail.category} />
                <DetailField label="Version" value={showDetail.version} />
                <DetailField label="Date Added" value={showDetail.createdAt} />
                <DetailField label="File Type" value={showDetail.fileType} />
              </div>

              <DetailField
                label="Description"
                value={showDetail.description || "No description provided."}
              />

              <DetailField
                label="File Location"
                value={showDetail.location || "Not specified"}
              />

              <DetailField
                label="Tags"
                value={showDetail.tags || "No tags"}
              />

              <DetailField
                label="Additional Notes"
                value={showDetail.notes || "No additional notes."}
              />

              <div className="flex gap-3 border-t border-slate-100 pt-4">
                <button
                  onClick={() => {
                    openEditModal(showDetail);
                    setShowDetail(null);
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <Pencil size={16} />
                  Edit
                </button>

                <button
                  onClick={() => downloadFile(showDetail)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-sky-600 py-3 text-sm font-semibold text-white hover:bg-sky-700"
                >
                  <Download size={16} />
                  Download
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-slate-100 p-3">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="mt-2 break-words whitespace-pre-wrap text-sm text-slate-700">
        {value}
      </p>
    </div>
  );
}
