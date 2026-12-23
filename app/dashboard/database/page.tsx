
"use client";

import { useMemo, useState } from "react";
import {
  Database,
  Plus,
  Search,
  Table2,
  GitBranch,
  Code2,
  FileText,
  MoreHorizontal,
  X,
  Trash2,
  Pencil,
  Eye,
  Copy,
  Check,
  Layers3,
  HardDrive,
  Network,
  BookOpen,
  ChevronRight,
  SearchX,
  CircleHelp,
} from "lucide-react";

type DatabaseItem = {
  id: number;
  name: string;
  description: string;
  type: "Table" | "View" | "Procedure" | "Other";
  columns: number;
  primaryKey: string;
  createdAt: string;
  notes: string;
};

type QueryItem = {
  id: number;
  title: string;
  description: string;
  query: string;
  category: string;
};

type RelationItem = {
  id: number;
  name: string;
  description: string;
  source: string;
  target: string;
  relation: string;
};

type TabType = "overview" | "tables" | "relationships" | "queries" | "notes";

const initialTabs: { id: TabType; label: string; icon: typeof Database }[] = [
  { id: "overview", label: "Overview", icon: Layers3 },
  { id: "tables", label: "Tables & Schema", icon: Table2 },
  { id: "relationships", label: "Relationships", icon: GitBranch },
  { id: "queries", label: "SQL Queries", icon: Code2 },
  { id: "notes", label: "Database Notes", icon: BookOpen },
];

export default function DatabasePage() {
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [search, setSearch] = useState("");

  const [tables, setTables] = useState<DatabaseItem[]>([]);
  const [queries, setQueries] = useState<QueryItem[]>([]);
  const [relationships, setRelationships] = useState<RelationItem[]>([]);

  const [databaseName, setDatabaseName] = useState("");
  const [databaseType, setDatabaseType] = useState("MySQL");
  const [databaseVersion, setDatabaseVersion] = useState("");
  const [databaseDescription, setDatabaseDescription] = useState("");

  const [showTableModal, setShowTableModal] = useState(false);
  const [showQueryModal, setShowQueryModal] = useState(false);
  const [showRelationModal, setShowRelationModal] = useState(false);
  const [showDetail, setShowDetail] = useState<DatabaseItem | null>(null);

  const [editingTable, setEditingTable] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const [tableForm, setTableForm] = useState({
    name: "",
    description: "",
    type: "Table" as DatabaseItem["type"],
    columns: "0",
    primaryKey: "",
    notes: "",
  });

  const [queryForm, setQueryForm] = useState({
    title: "",
    description: "",
    query: "",
    category: "CRUD",
  });

  const [relationForm, setRelationForm] = useState({
    name: "",
    description: "",
    source: "",
    target: "",
    relation: "One-to-One",
  });

  const [databaseNotes, setDatabaseNotes] = useState("");

  const filteredTables = useMemo(() => {
    return tables.filter((table) =>
      `${table.name} ${table.description} ${table.type}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [tables, search]);

  const filteredQueries = useMemo(() => {
    return queries.filter((query) =>
      `${query.title} ${query.description} ${query.category}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [queries, search]);

  const totalColumns = tables.reduce(
    (total, table) => total + table.columns,
    0
  );

  function resetTableForm() {
    setTableForm({
      name: "",
      description: "",
      type: "Table",
      columns: "0",
      primaryKey: "",
      notes: "",
    });
    setEditingTable(null);
  }

  function openAddTable() {
    resetTableForm();
    setShowTableModal(true);
  }

  function openEditTable(table: DatabaseItem) {
    setTableForm({
      name: table.name,
      description: table.description,
      type: table.type,
      columns: String(table.columns),
      primaryKey: table.primaryKey,
      notes: table.notes,
    });
    setEditingTable(table.id);
    setShowTableModal(true);
  }

  function saveTable() {
    if (!tableForm.name.trim()) return;

    const data: DatabaseItem = {
      id: editingTable ?? Date.now(),
      name: tableForm.name.trim(),
      description: tableForm.description.trim(),
      type: tableForm.type,
      columns: Math.max(0, Number(tableForm.columns) || 0),
      primaryKey: tableForm.primaryKey.trim(),
      createdAt: new Date().toLocaleDateString("id-ID"),
      notes: tableForm.notes.trim(),
    };

    if (editingTable !== null) {
      setTables((prev) =>
        prev.map((item) => (item.id === editingTable ? data : item))
      );
    } else {
      setTables((prev) => [...prev, data]);
    }

    setShowTableModal(false);
    resetTableForm();
  }

  function deleteTable(id: number) {
    if (!confirm("Hapus catatan tabel ini?")) return;
    setTables((prev) => prev.filter((item) => item.id !== id));
    if (showDetail?.id === id) setShowDetail(null);
  }

  function saveQuery() {
    if (!queryForm.title.trim() || !queryForm.query.trim()) return;

    setQueries((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: queryForm.title.trim(),
        description: queryForm.description.trim(),
        query: queryForm.query.trim(),
        category: queryForm.category,
      },
    ]);

    setQueryForm({
      title: "",
      description: "",
      query: "",
      category: "CRUD",
    });

    setShowQueryModal(false);
  }

  function deleteQuery(id: number) {
    if (!confirm("Hapus SQL query ini?")) return;
    setQueries((prev) => prev.filter((item) => item.id !== id));
  }

  function saveRelation() {
    if (
      !relationForm.name.trim() ||
      !relationForm.source.trim() ||
      !relationForm.target.trim()
    ) return;

    setRelationships((prev) => [
      ...prev,
      {
        id: Date.now(),
        ...relationForm,
      },
    ]);

    setRelationForm({
      name: "",
      description: "",
      source: "",
      target: "",
      relation: "One-to-One",
    });

    setShowRelationModal(false);
  }

  function deleteRelation(id: number) {
    if (!confirm("Hapus relasi ini?")) return;
    setRelationships((prev) => prev.filter((item) => item.id !== id));
  }

  async function copyQuery(query: string) {
    try {
      await navigator.clipboard.writeText(query);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      alert("Tidak dapat menyalin query.");
    }
  }

  const stats = [
    {
      label: "Database Tables",
      value: tables.filter((item) => item.type === "Table").length,
      icon: Table2,
    },
    {
      label: "Total Columns",
      value: totalColumns,
      icon: Layers3,
    },
    {
      label: "Relationships",
      value: relationships.length,
      icon: GitBranch,
    },
    {
      label: "SQL Queries",
      value: queries.length,
      icon: Code2,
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
              <span className="text-sky-600">Database Notes</span>
            </div>

            <h1 className="text-2xl font-bold text-slate-800">
              Database Notes
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Organize database structures, relationships, SQL queries, and technical notes.
            </p>
          </div>

          <button
            onClick={() => {
              if (activeTab === "tables") openAddTable();
              else if (activeTab === "queries") setShowQueryModal(true);
              else if (activeTab === "relationships") setShowRelationModal(true);
              else openAddTable();
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700"
          >
            <Plus size={17} />
            {activeTab === "queries"
              ? "Add Query"
              : activeTab === "relationships"
              ? "Add Relationship"
              : "Add Table"}
          </button>
        </div>

        {/* Database Configuration */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-sky-50 p-3 text-sky-600">
              <Database size={22} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-800">
                Database Configuration
              </h2>
              <p className="text-xs text-slate-400">
                General information about your project database
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-500">
                Database Name
              </label>
              <input
                value={databaseName}
                onChange={(e) => setDatabaseName(e.target.value)}
                placeholder="e.g. project_database"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-500">
                Database System
              </label>
              <select
                value={databaseType}
                onChange={(e) => setDatabaseType(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-sky-400"
              >
                <option>MySQL</option>
                <option>PostgreSQL</option>
                <option>MongoDB</option>
                <option>SQLite</option>
                <option>MariaDB</option>
                <option>Microsoft SQL Server</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-500">
                Version
              </label>
              <input
                value={databaseVersion}
                onChange={(e) => setDatabaseVersion(e.target.value)}
                placeholder="e.g. 8.0"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-sky-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-500">
                Database Description
              </label>
              <input
                value={databaseDescription}
                onChange={(e) => setDatabaseDescription(e.target.value)}
                placeholder="Short description..."
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-sky-400"
              />
            </div>
          </div>

          <p className="mt-4 flex items-center gap-2 text-xs text-slate-400">
            <CircleHelp size={14} />
            Configuration ini masih tersimpan sementara di halaman dan belum terhubung ke backend.
          </p>
        </section>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-xs font-medium text-slate-500">
                    {stat.label}
                  </p>
                  <div className="rounded-xl bg-sky-50 p-2.5 text-sky-600">
                    <Icon size={18} />
                  </div>
                </div>
                <p className="text-2xl font-bold text-slate-800">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto border-b border-slate-200">
          {initialTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSearch("");
                }}
                className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "border-sky-600 text-sky-600"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search */}
        {(activeTab === "tables" || activeTab === "queries") && (
          <div className="relative max-w-md">
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search..."
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-sky-400"
            />
          </div>
        )}

        {/* Overview */}
        {activeTab === "overview" && (
          <div className="grid gap-5 lg:grid-cols-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="mb-5 font-semibold text-slate-800">
                Database Structure
              </h3>

              <div className="space-y-4">
                {[
                  {
                    label: "Tables",
                    value: tables.filter((t) => t.type === "Table").length,
                    icon: Table2,
                  },
                  {
                    label: "Views & Procedures",
                    value: tables.filter((t) => t.type !== "Table").length,
                    icon: HardDrive,
                  },
                  {
                    label: "Relationships",
                    value: relationships.length,
                    icon: Network,
                  },
                  {
                    label: "Saved Queries",
                    value: queries.length,
                    icon: Code2,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-xl bg-slate-50 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={18} className="text-sky-600" />
                        <span className="text-sm text-slate-600">
                          {item.label}
                        </span>
                      </div>
                      <span className="font-semibold text-slate-800">
                        {item.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="mb-5 font-semibold text-slate-800">
                Quick Access
              </h3>

              <div className="space-y-3">
                {[
                  {
                    title: "Manage Tables & Schema",
                    desc: "Document tables, columns, and primary keys.",
                    tab: "tables" as TabType,
                    icon: Table2,
                  },
                  {
                    title: "Database Relationships",
                    desc: "Record connections between tables.",
                    tab: "relationships" as TabType,
                    icon: GitBranch,
                  },
                  {
                    title: "SQL Query Collection",
                    desc: "Save useful SQL statements.",
                    tab: "queries" as TabType,
                    icon: Code2,
                  },
                  {
                    title: "Technical Notes",
                    desc: "Keep important database decisions.",
                    tab: "notes" as TabType,
                    icon: FileText,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.tab}
                      onClick={() => setActiveTab(item.tab)}
                      className="flex w-full items-center gap-4 rounded-xl border border-slate-100 p-4 text-left transition hover:border-sky-200 hover:bg-sky-50/50"
                    >
                      <div className="rounded-xl bg-sky-50 p-3 text-sky-600">
                        <Icon size={19} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-slate-700">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {item.desc}
                        </p>
                      </div>
                      <ChevronRight size={17} className="text-slate-400" />
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2">
              <h3 className="mb-2 font-semibold text-slate-800">
                Database Documentation
              </h3>
              <p className="mb-5 text-sm text-slate-500">
                Keep your database documentation organized throughout development.
              </p>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  {
                    title: "Schema Documentation",
                    desc: "Record the structure of each database table.",
                  },
                  {
                    title: "Relationship Mapping",
                    desc: "Describe primary keys, foreign keys, and cardinality.",
                  },
                  {
                    title: "Query Documentation",
                    desc: "Store SQL queries and explain their purpose.",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-100 p-4"
                  >
                    <h4 className="text-sm font-semibold text-slate-700">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-xs leading-5 text-slate-400">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Tables */}
        {activeTab === "tables" && (
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-semibold text-slate-800">
                  Tables & Schema
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Document your database tables and their structures.
                </p>
              </div>
              <button
                onClick={openAddTable}
                className="flex items-center justify-center gap-2 rounded-lg bg-sky-50 px-4 py-2.5 text-sm font-semibold text-sky-700 hover:bg-sky-100"
              >
                <Plus size={16} /> Add Table
              </button>
            </div>

            {filteredTables.length === 0 ? (
              <EmptyState
                title={search ? "No matching tables" : "No tables documented yet"}
                description={
                  search
                    ? "Try another keyword."
                    : "Start documenting your database schema by adding your first table."
                }
                icon={search ? SearchX : Table2}
              />
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredTables.map((table) => (
                  <div
                    key={table.id}
                    className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    <div className="flex min-w-0 items-start gap-4">
                      <div className="rounded-xl bg-sky-50 p-3 text-sky-600">
                        <Table2 size={20} />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-semibold text-slate-800">
                          {table.name}
                        </h4>
                        <p className="mt-1 text-sm text-slate-500">
                          {table.description || "No description provided."}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <span className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
                            {table.type}
                          </span>
                          <span className="rounded-md bg-sky-50 px-2 py-1 text-xs text-sky-700">
                            {table.columns} columns
                          </span>
                          {table.primaryKey && (
                            <span className="rounded-md bg-amber-50 px-2 py-1 text-xs text-amber-700">
                              PK: {table.primaryKey}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setShowDetail(table)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-sky-50 hover:text-sky-600"
                        title="View details"
                      >
                        <Eye size={17} />
                      </button>
                      <button
                        onClick={() => openEditTable(table)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        title="Edit"
                      >
                        <Pencil size={17} />
                      </button>
                      <button
                        onClick={() => deleteTable(table.id)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500"
                        title="Delete"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Relationships */}
        {activeTab === "relationships" && (
          <section className="rounded-2xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h3 className="font-semibold text-slate-800">
                  Table Relationships
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Document how your database tables are connected.
                </p>
              </div>
              <button
                onClick={() => setShowRelationModal(true)}
                className="flex items-center gap-2 rounded-lg bg-sky-50 px-3 py-2 text-sm font-semibold text-sky-700 hover:bg-sky-100"
              >
                <Plus size={16} /> Add
              </button>
            </div>

            {relationships.length === 0 ? (
              <EmptyState
                title="No relationships documented"
                description="Add a relationship to describe how your tables connect."
                icon={GitBranch}
              />
            ) : (
              <div className="space-y-3 p-5">
                {relationships.map((relation) => (
                  <div
                    key={relation.id}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-semibold text-slate-800">
                          {relation.name}
                        </h4>
                        <p className="mt-1 text-xs text-slate-400">
                          {relation.description}
                        </p>
                      </div>
                      <button
                        onClick={() => deleteRelation(relation.id)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <span className="rounded-lg bg-sky-50 px-3 py-2 text-sm font-medium text-sky-700">
                        {relation.source}
                      </span>
                      <div className="flex items-center gap-2 text-slate-400">
                        <GitBranch size={16} />
                        <span className="text-xs">{relation.relation}</span>
                        <ChevronRight size={15} />
                      </div>
                      <span className="rounded-lg bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700">
                        {relation.target}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Queries */}
        {activeTab === "queries" && (
          <section className="rounded-2xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h3 className="font-semibold text-slate-800">
                  SQL Query Collection
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Save and organize useful SQL queries.
                </p>
              </div>
              <button
                onClick={() => setShowQueryModal(true)}
                className="flex items-center gap-2 rounded-lg bg-sky-50 px-3 py-2 text-sm font-semibold text-sky-700 hover:bg-sky-100"
              >
                <Plus size={16} /> Add Query
              </button>
            </div>

            {filteredQueries.length === 0 ? (
              <EmptyState
                title={search ? "No matching queries" : "No SQL queries saved"}
                description="Save SQL statements with descriptions so they are easy to find later."
                icon={Code2}
              />
            ) : (
              <div className="space-y-4 p-5">
                {filteredQueries.map((item) => (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-xl border border-slate-200"
                  >
                    <div className="flex items-start justify-between gap-3 p-4">
                      <div>
                        <h4 className="font-semibold text-slate-800">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-sm text-slate-500">
                          {item.description}
                        </p>
                        <span className="mt-2 inline-block rounded-md bg-sky-50 px-2 py-1 text-xs text-sky-700">
                          {item.category}
                        </span>
                      </div>
                      <button
                        onClick={() => deleteQuery(item.id)}
                        className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="relative bg-slate-900 p-4">
                      <button
                        onClick={() => copyQuery(item.query)}
                        className="absolute right-3 top-3 flex items-center gap-1 rounded-md bg-white/10 px-2 py-1.5 text-xs text-white hover:bg-white/20"
                      >
                        {copied ? <Check size={13} /> : <Copy size={13} />}
                        {copied ? "Copied" : "Copy"}
                      </button>
                      <pre className="overflow-x-auto whitespace-pre-wrap pr-16 font-mono text-xs leading-6 text-sky-100">
                        {item.query}
                      </pre>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Notes */}
        {activeTab === "notes" && (
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-xl bg-sky-50 p-3 text-sky-600">
                <BookOpen size={21} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-800">
                  Database Technical Notes
                </h3>
                <p className="text-xs text-slate-400">
                  Record database decisions, configurations, and technical findings.
                </p>
              </div>
            </div>

            <textarea
              value={databaseNotes}
              onChange={(e) => setDatabaseNotes(e.target.value)}
              rows={16}
              placeholder={`Write your database notes here...

Example:
1. Database Design Decisions
2. Naming Conventions
3. Indexing Strategy
4. Backup and Recovery
5. Security Considerations
6. Database Migration Notes
7. Performance Optimization`}
              className="w-full resize-y rounded-xl border border-slate-200 p-4 text-sm leading-7 text-slate-700 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
            />

            <p className="mt-3 text-xs text-slate-400">
              {databaseNotes.length} characters
            </p>
          </section>
        )}

        <div className="rounded-xl border border-sky-100 bg-sky-50/60 p-4">
          <div className="flex items-start gap-3">
            <CircleHelp size={18} className="mt-0.5 shrink-0 text-sky-600" />
            <div>
              <p className="text-sm font-semibold text-sky-800">
                Database documentation tip
              </p>
              <p className="mt-1 text-xs leading-5 text-sky-700">
                Document every important schema change, relationship, and query.
                This makes database maintenance and project handover easier.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Add / Edit Table Modal */}
      {showTableModal && (
        <Modal
          title={editingTable !== null ? "Edit Table" : "Add Database Table"}
          onClose={() => {
            setShowTableModal(false);
            resetTableForm();
          }}
        >
          <div className="space-y-4">
            <FormField label="Table Name *">
              <input
                value={tableForm.name}
                onChange={(e) =>
                  setTableForm({ ...tableForm, name: e.target.value })
                }
                placeholder="e.g. users"
                className="input-style"
              />
            </FormField>

            <FormField label="Description">
              <input
                value={tableForm.description}
                onChange={(e) =>
                  setTableForm({ ...tableForm, description: e.target.value })
                }
                placeholder="Describe the purpose of this table"
                className="input-style"
              />
            </FormField>

            <div className="grid grid-cols-2 gap-3">
              <FormField label="Object Type">
                <select
                  value={tableForm.type}
                  onChange={(e) =>
                    setTableForm({
                      ...tableForm,
                      type: e.target.value as DatabaseItem["type"],
                    })
                  }
                  className="input-style"
                >
                  <option>Table</option>
                  <option>View</option>
                  <option>Procedure</option>
                  <option>Other</option>
                </select>
              </FormField>

              <FormField label="Number of Columns">
                <input
                  type="number"
                  min="0"
                  value={tableForm.columns}
                  onChange={(e) =>
                    setTableForm({ ...tableForm, columns: e.target.value })
                  }
                  className="input-style"
                />
              </FormField>
            </div>

            <FormField label="Primary Key">
              <input
                value={tableForm.primaryKey}
                onChange={(e) =>
                  setTableForm({ ...tableForm, primaryKey: e.target.value })
                }
                placeholder="e.g. id_user"
                className="input-style"
              />
            </FormField>

            <FormField label="Additional Notes">
              <textarea
                value={tableForm.notes}
                onChange={(e) =>
                  setTableForm({ ...tableForm, notes: e.target.value })
                }
                rows={3}
                placeholder="Other schema details..."
                className="input-style"
              />
            </FormField>

            <ModalActions
              onCancel={() => {
                setShowTableModal(false);
                resetTableForm();
              }}
              onSave={saveTable}
              disabled={!tableForm.name.trim()}
            />
          </div>
        </Modal>
      )}

      {/* Add Query Modal */}
      {showQueryModal && (
        <Modal
          title="Add SQL Query"
          onClose={() => setShowQueryModal(false)}
        >
          <div className="space-y-4">
            <FormField label="Query Title *">
              <input
                value={queryForm.title}
                onChange={(e) =>
                  setQueryForm({ ...queryForm, title: e.target.value })
                }
                placeholder="e.g. Get all active users"
                className="input-style"
              />
            </FormField>

            <FormField label="Description">
              <input
                value={queryForm.description}
                onChange={(e) =>
                  setQueryForm({ ...queryForm, description: e.target.value })
                }
                placeholder="Explain what this query does"
                className="input-style"
              />
            </FormField>

            <FormField label="Category">
              <select
                value={queryForm.category}
                onChange={(e) =>
                  setQueryForm({ ...queryForm, category: e.target.value })
                }
                className="input-style"
              >
                <option>CRUD</option>
                <option>DDL</option>
                <option>Join</option>
                <option>Aggregation</option>
                <option>Optimization</option>
                <option>Migration</option>
                <option>Other</option>
              </select>
            </FormField>

            <FormField label="SQL Query *">
              <textarea
                value={queryForm.query}
                onChange={(e) =>
                  setQueryForm({ ...queryForm, query: e.target.value })
                }
                rows={7}
                placeholder="SELECT * FROM users;"
                className="input-style font-mono"
              />
            </FormField>

            <ModalActions
              onCancel={() => setShowQueryModal(false)}
              onSave={saveQuery}
              disabled={!queryForm.title.trim() || !queryForm.query.trim()}
            />
          </div>
        </Modal>
      )}

      {/* Add Relationship Modal */}
      {showRelationModal && (
        <Modal
          title="Add Table Relationship"
          onClose={() => setShowRelationModal(false)}
        >
          <div className="space-y-4">
            <FormField label="Relationship Name *">
              <input
                value={relationForm.name}
                onChange={(e) =>
                  setRelationForm({ ...relationForm, name: e.target.value })
                }
                placeholder="e.g. User has many projects"
                className="input-style"
              />
            </FormField>

            <FormField label="Description">
              <input
                value={relationForm.description}
                onChange={(e) =>
                  setRelationForm({
                    ...relationForm,
                    description: e.target.value,
                  })
                }
                placeholder="Describe the relationship"
                className="input-style"
              />
            </FormField>

            <div className="grid grid-cols-2 gap-3">
              <FormField label="Source Table *">
                <input
                  value={relationForm.source}
                  onChange={(e) =>
                    setRelationForm({
                      ...relationForm,
                      source: e.target.value,
                    })
                  }
                  placeholder="users"
                  className="input-style"
                />
              </FormField>

              <FormField label="Target Table *">
                <input
                  value={relationForm.target}
                  onChange={(e) =>
                    setRelationForm({
                      ...relationForm,
                      target: e.target.value,
                    })
                  }
                  placeholder="projects"
                  className="input-style"
                />
              </FormField>
            </div>

            <FormField label="Relationship Type">
              <select
                value={relationForm.relation}
                onChange={(e) =>
                  setRelationForm({
                    ...relationForm,
                    relation: e.target.value,
                  })
                }
                className="input-style"
              >
                <option>One-to-One</option>
                <option>One-to-Many</option>
                <option>Many-to-One</option>
                <option>Many-to-Many</option>
              </select>
            </FormField>

            <ModalActions
              onCancel={() => setShowRelationModal(false)}
              onSave={saveRelation}
              disabled={
                !relationForm.name.trim() ||
                !relationForm.source.trim() ||
                !relationForm.target.trim()
              }
            />
          </div>
        </Modal>
      )}

      {/* Table Detail Modal */}
      {showDetail && (
        <Modal
          title={`Table: ${showDetail.name}`}
          onClose={() => setShowDetail(null)}
        >
          <div className="space-y-4">
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="text-xs text-slate-400">Description</p>
              <p className="mt-1 text-sm text-slate-700">
                {showDetail.description || "No description provided."}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-100 p-4">
                <p className="text-xs text-slate-400">Object Type</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {showDetail.type}
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 p-4">
                <p className="text-xs text-slate-400">Columns</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {showDetail.columns}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 p-4">
              <p className="text-xs text-slate-400">Primary Key</p>
              <p className="mt-1 font-semibold text-slate-800">
                {showDetail.primaryKey || "Not specified"}
              </p>
            </div>

            <div className="rounded-xl border border-slate-100 p-4">
              <p className="text-xs text-slate-400">Additional Notes</p>
              <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">
                {showDetail.notes || "No additional notes."}
              </p>
            </div>

            <button
              onClick={() => {
                openEditTable(showDetail);
                setShowDetail(null);
              }}
              className="w-full rounded-xl bg-sky-600 py-3 text-sm font-semibold text-white hover:bg-sky-700"
            >
              Edit Table
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

function EmptyState({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description: string;
  icon: typeof Database;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
      <div className="mb-4 rounded-2xl bg-slate-50 p-5 text-slate-400">
        <Icon size={30} strokeWidth={1.5} />
      </div>
      <h3 className="font-semibold text-slate-700">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">
        {description}
      </p>
    </div>
  );
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-4">
          <h3 className="font-semibold text-slate-800">{title}</h3>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-slate-600">
        {label}
      </label>
      {children}
    </div>
  );
}

function ModalActions({
  onCancel,
  onSave,
  disabled,
}: {
  onCancel: () => void;
  onSave: () => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
      <button
        onClick={onCancel}
        className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
      >
        Cancel
      </button>
      <button
        onClick={onSave}
        disabled={disabled}
        className="rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Save
      </button>
    </div>
  );
}
