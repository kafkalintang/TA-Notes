
"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  Bug,
  AlertTriangle,
  Clock3,
  CheckCircle2,
  CircleDot,
  X,
  Trash2,
  CalendarDays,
  ChevronRight,
  FileText,
  RefreshCw,
  ClipboardList,
  Filter,
  ExternalLink,
} from "lucide-react";

type Severity = "Critical" | "High" | "Medium" | "Low";
type Priority = "Urgent" | "High" | "Medium" | "Low";
type BugStatus = "Open" | "In Progress" | "Resolved" | "Closed";
type RetestResult = "Not Tested" | "Pass" | "Fail" | "Blocked";

type BugItem = {
  id: number;
  title: string;
  description: string;
  module: string;
  severity: Severity;
  priority: Priority;
  status: BugStatus;
  steps: string;
  expected: string;
  actual: string;
  rootCause: string;
  solution: string;
  retest: RetestResult;
  evidence: string;
  createdAt: string;
};

const statusOptions: BugStatus[] = [
  "Open",
  "In Progress",
  "Resolved",
  "Closed",
];

const severityOptions: Severity[] = [
  "Critical",
  "High",
  "Medium",
  "Low",
];

const priorityOptions: Priority[] = [
  "Urgent",
  "High",
  "Medium",
  "Low",
];

const retestOptions: RetestResult[] = [
  "Not Tested",
  "Pass",
  "Fail",
  "Blocked",
];

const statusStyle: Record<BugStatus, string> = {
  Open: "bg-red-50 text-red-600",
  "In Progress": "bg-blue-50 text-blue-700",
  Resolved: "bg-emerald-50 text-emerald-700",
  Closed: "bg-slate-100 text-slate-600",
};

const severityStyle: Record<Severity, string> = {
  Critical: "bg-red-100 text-red-700",
  High: "bg-orange-50 text-orange-700",
  Medium: "bg-amber-50 text-amber-700",
  Low: "bg-slate-100 text-slate-600",
};

const priorityStyle: Record<Priority, string> = {
  Urgent: "bg-red-50 text-red-600",
  High: "bg-orange-50 text-orange-700",
  Medium: "bg-amber-50 text-amber-700",
  Low: "bg-slate-100 text-slate-600",
};

const retestStyle: Record<RetestResult, string> = {
  "Not Tested": "bg-slate-100 text-slate-600",
  Pass: "bg-emerald-50 text-emerald-700",
  Fail: "bg-red-50 text-red-600",
  Blocked: "bg-amber-50 text-amber-700",
};

type ModalMode = "create" | "detail" | "edit" | null;

export default function BugTrackerPage() {
  const [bugs, setBugs] = useState<BugItem[]>([]);
  const [modal, setModal] = useState<ModalMode>(null);
  const [selectedBug, setSelectedBug] = useState<BugItem | null>(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [severityFilter, setSeverityFilter] = useState("All");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [module, setModule] = useState("");
  const [severity, setSeverity] = useState<Severity>("Medium");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [status, setStatus] = useState<BugStatus>("Open");
  const [steps, setSteps] = useState("");
  const [expected, setExpected] = useState("");
  const [actual, setActual] = useState("");
  const [rootCause, setRootCause] = useState("");
  const [solution, setSolution] = useState("");
  const [retest, setRetest] = useState<RetestResult>("Not Tested");
  const [evidence, setEvidence] = useState("");

  const openCount = bugs.filter((bug) => bug.status === "Open").length;

  const inProgressCount = bugs.filter(
    (bug) => bug.status === "In Progress"
  ).length;

  const resolvedCount = bugs.filter(
    (bug) => bug.status === "Resolved"
  ).length;

  const criticalCount = bugs.filter(
    (bug) => bug.severity === "Critical"
  ).length;

  const filteredBugs = useMemo(() => {
    const keyword = search.toLowerCase();

    return bugs.filter((bug) => {
      const matchesSearch =
        bug.title.toLowerCase().includes(keyword) ||
        bug.description.toLowerCase().includes(keyword) ||
        bug.module.toLowerCase().includes(keyword) ||
        `BUG-${String(bug.id).padStart(4, "0")}`.toLowerCase().includes(keyword);

      const matchesStatus =
        statusFilter === "All" || bug.status === statusFilter;

      const matchesSeverity =
        severityFilter === "All" || bug.severity === severityFilter;

      return matchesSearch && matchesStatus && matchesSeverity;
    });
  }, [bugs, search, statusFilter, severityFilter]);

  function resetForm() {
    setTitle("");
    setDescription("");
    setModule("");
    setSeverity("Medium");
    setPriority("Medium");
    setStatus("Open");
    setSteps("");
    setExpected("");
    setActual("");
    setRootCause("");
    setSolution("");
    setRetest("Not Tested");
    setEvidence("");
  }

  function openCreateModal() {
    resetForm();
    setSelectedBug(null);
    setModal("create");
  }

  function openDetail(bug: BugItem) {
    setSelectedBug(bug);
    setModal("detail");
  }

  function loadBugIntoForm(bug: BugItem) {
    setSelectedBug(bug);
    setTitle(bug.title);
    setDescription(bug.description);
    setModule(bug.module);
    setSeverity(bug.severity);
    setPriority(bug.priority);
    setStatus(bug.status);
    setSteps(bug.steps);
    setExpected(bug.expected);
    setActual(bug.actual);
    setRootCause(bug.rootCause);
    setSolution(bug.solution);
    setRetest(bug.retest);
    setEvidence(bug.evidence);
    setModal("edit");
  }

  function closeModal() {
    setModal(null);
    setSelectedBug(null);
    resetForm();
  }

  function saveBug() {
    if (!title.trim()) return;

    const now = new Date().toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    if (modal === "edit" && selectedBug) {
      const updatedBug: BugItem = {
        ...selectedBug,
        title: title.trim(),
        description: description.trim(),
        module: module.trim(),
        severity,
        priority,
        status,
        steps,
        expected,
        actual,
        rootCause,
        solution,
        retest,
        evidence,
      };

      setBugs((current) =>
        current.map((bug) =>
          bug.id === selectedBug.id ? updatedBug : bug
        )
      );
    } else {
      const newBug: BugItem = {
        id: Date.now(),
        title: title.trim(),
        description: description.trim(),
        module: module.trim(),
        severity,
        priority,
        status,
        steps,
        expected,
        actual,
        rootCause,
        solution,
        retest,
        evidence,
        createdAt: now,
      };

      setBugs((current) => [newBug, ...current]);
    }

    closeModal();
  }

  function updateStatus(id: number, newStatus: BugStatus) {
    setBugs((current) =>
      current.map((bug) =>
        bug.id === id ? { ...bug, status: newStatus } : bug
      )
    );

    if (selectedBug?.id === id) {
      setSelectedBug((current) =>
        current ? { ...current, status: newStatus } : current
      );
    }
  }

  function deleteBug(id: number) {
    setBugs((current) => current.filter((bug) => bug.id !== id));
    closeModal();
  }

  function formatBugId(id: number) {
    return `BUG-${String(id).padStart(4, "0")}`;
  }

  function formatDate(date: string) {
    if (!date) return "Not specified";

    return new Date(`${date}T00:00:00`).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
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
              <span className="text-blue-600">Bug Tracker</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Bug Tracker
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Record, investigate, and track software defects throughout development.
            </p>
          </div>

          <button
            onClick={openCreateModal}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Report a Bug
          </button>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Bugs"
            value={bugs.length}
            icon={Bug}
            color="blue"
          />

          <StatCard
            title="Open Bugs"
            value={openCount}
            icon={AlertTriangle}
            color="red"
          />

          <StatCard
            title="In Progress"
            value={inProgressCount}
            icon={Clock3}
            color="amber"
          />

          <StatCard
            title="Resolved"
            value={resolvedCount}
            icon={CheckCircle2}
            color="green"
          />
        </div>

        {/* CRITICAL NOTICE */}
        {criticalCount > 0 && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
            <AlertTriangle className="mt-0.5 text-red-600" size={19} />
            <div>
              <h3 className="text-sm font-semibold text-red-700">
                Critical issues require attention
              </h3>
              <p className="mt-1 text-xs text-red-600">
                There are {criticalCount} critical bug(s) recorded.
              </p>
            </div>
          </div>
        )}

        {/* BUG LIST */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Reported Issues
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Review and manage reported software defects.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search bugs..."
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-4 text-sm outline-none focus:border-blue-400 sm:w-52"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400"
              >
                <option value="All">All Status</option>
                {statusOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <select
                value={severityFilter}
                onChange={(event) => setSeverityFilter(event.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400"
              >
                <option value="All">All Severity</option>
                {severityOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredBugs.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-16 text-center">
              <div className="mb-4 rounded-2xl bg-blue-50 p-5 text-blue-500">
                <Bug size={30} />
              </div>

              <h3 className="font-semibold text-slate-800">
                {bugs.length === 0
                  ? "No bugs reported yet"
                  : "No matching bugs found"}
              </h3>

              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                {bugs.length === 0
                  ? "When you discover a software defect, report it here to keep track of its investigation and resolution."
                  : "Try changing your search keyword or selected filters."}
              </p>

              {bugs.length === 0 && (
                <button
                  onClick={openCreateModal}
                  className="mt-5 flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <Plus size={16} />
                  Report First Bug
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredBugs.map((bug) => (
                <div
                  key={bug.id}
                  className="flex flex-col justify-between gap-4 p-5 transition hover:bg-slate-50 lg:flex-row lg:items-center lg:px-6"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="rounded-xl bg-red-50 p-3 text-red-500">
                      <Bug size={21} />
                    </div>

                    <div className="min-w-0">
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold text-blue-600">
                          {formatBugId(bug.id)}
                        </span>

                        <span className="text-xs text-slate-300">•</span>

                        <span className="text-xs text-slate-400">
                          {bug.module || "Unspecified module"}
                        </span>
                      </div>

                      <h3 className="font-semibold text-slate-800">
                        {bug.title}
                      </h3>

                      <p className="mt-1 line-clamp-2 text-sm text-slate-500">
                        {bug.description || "No description provided."}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${severityStyle[bug.severity]}`}
                        >
                          {bug.severity}
                        </span>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyle[bug.priority]}`}
                        >
                          {bug.priority} Priority
                        </span>

                        <span className="flex items-center gap-1 text-xs text-slate-400">
                          <CalendarDays size={12} />
                          {bug.createdAt}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 lg:justify-end">
                    <select
                      value={bug.status}
                      onChange={(event) =>
                        updateStatus(bug.id, event.target.value as BugStatus)
                      }
                      className={`rounded-lg border-0 px-3 py-2 text-xs font-semibold outline-none ${statusStyle[bug.status]}`}
                    >
                      {statusOptions.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>

                    <button
                      onClick={() => openDetail(bug)}
                      className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:border-blue-300 hover:text-blue-600"
                    >
                      Details
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="border-t border-slate-100 px-6 py-4">
            <p className="text-xs text-slate-400">
              Showing {filteredBugs.length} of {bugs.length} reported bugs
            </p>
          </div>
        </section>

        {/* BUG LIFECYCLE */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-5">
            <h2 className="font-bold text-slate-800">Bug Lifecycle</h2>
            <p className="mt-1 text-sm text-slate-500">
              Understand the process of handling software defects.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Open",
                description: "Bug has been reported and awaits investigation.",
                icon: CircleDot,
                color: "text-red-500 bg-red-50",
              },
              {
                title: "In Progress",
                description: "The issue is being investigated or fixed.",
                icon: Clock3,
                color: "text-blue-600 bg-blue-50",
              },
              {
                title: "Resolved",
                description: "A fix has been implemented and awaits retest.",
                icon: CheckCircle2,
                color: "text-emerald-600 bg-emerald-50",
              },
              {
                title: "Closed",
                description: "The issue has been verified and closed.",
                icon: CheckCircle2,
                color: "text-slate-600 bg-slate-100",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-100 p-4"
                >
                  <div className={`mb-3 w-fit rounded-lg p-2 ${item.color}`}>
                    <Icon size={18} />
                  </div>

                  <h3 className="text-sm font-semibold text-slate-800">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* CREATE / EDIT MODAL */}
      {(modal === "create" || modal === "edit") && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  {modal === "create" ? "Report a Bug" : "Edit Bug Report"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Document the issue and its technical details.
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <FormField label="Bug Title" required>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Example: Login button does not respond"
                  className="form-input"
                />
              </FormField>

              <FormField label="Description">
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={3}
                  placeholder="Describe the problem..."
                  className="form-input resize-none"
                />
              </FormField>

              <FormField label="Affected Module">
                <input
                  value={module}
                  onChange={(event) => setModule(event.target.value)}
                  placeholder="Example: Authentication, Dashboard, API..."
                  className="form-input"
                />
              </FormField>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <FormField label="Severity">
                  <select
                    value={severity}
                    onChange={(event) =>
                      setSeverity(event.target.value as Severity)
                    }
                    className="form-input"
                  >
                    {severityOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Priority">
                  <select
                    value={priority}
                    onChange={(event) =>
                      setPriority(event.target.value as Priority)
                    }
                    className="form-input"
                  >
                    {priorityOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Status">
                  <select
                    value={status}
                    onChange={(event) =>
                      setStatus(event.target.value as BugStatus)
                    }
                    className="form-input"
                  >
                    {statusOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </FormField>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-800">
                  <ClipboardList size={17} className="text-blue-600" />
                  Reproduction Details
                </h3>

                <div className="space-y-4">
                  <FormField label="Steps to Reproduce">
                    <textarea
                      value={steps}
                      onChange={(event) => setSteps(event.target.value)}
                      rows={4}
                      placeholder={"1. Open the application\n2. Navigate to the affected page\n3. Perform the action..."}
                      className="form-input resize-y"
                    />
                  </FormField>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField label="Expected Result">
                      <textarea
                        value={expected}
                        onChange={(event) => setExpected(event.target.value)}
                        rows={3}
                        placeholder="What should happen?"
                        className="form-input resize-y"
                      />
                    </FormField>

                    <FormField label="Actual Result">
                      <textarea
                        value={actual}
                        onChange={(event) => setActual(event.target.value)}
                        rows={3}
                        placeholder="What actually happened?"
                        className="form-input resize-y"
                      />
                    </FormField>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-800">
                  <RefreshCw size={17} className="text-blue-600" />
                  Resolution & Retesting
                </h3>

                <div className="space-y-4">
                  <FormField label="Root Cause">
                    <textarea
                      value={rootCause}
                      onChange={(event) => setRootCause(event.target.value)}
                      rows={3}
                      placeholder="Describe the identified cause..."
                      className="form-input resize-none"
                    />
                  </FormField>

                  <FormField label="Solution">
                    <textarea
                      value={solution}
                      onChange={(event) => setSolution(event.target.value)}
                      rows={3}
                      placeholder="Describe the implemented solution..."
                      className="form-input resize-none"
                    />
                  </FormField>

                  <FormField label="Retest Result">
                    <select
                      value={retest}
                      onChange={(event) =>
                        setRetest(event.target.value as RetestResult)
                      }
                      className="form-input"
                    >
                      {retestOptions.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </FormField>

                  <FormField label="Evidence Reference">
                    <input
                      value={evidence}
                      onChange={(event) => setEvidence(event.target.value)}
                      placeholder="Evidence filename or reference..."
                      className="form-input"
                    />
                  </FormField>
                </div>
              </div>
            </div>

            <div className="sticky bottom-0 flex justify-end gap-3 border-t border-slate-100 bg-white px-6 py-5">
              <button
                onClick={closeModal}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={saveBug}
                disabled={!title.trim()}
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {modal === "create" ? "Save Bug Report" : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DETAIL MODAL */}
      {modal === "detail" && selectedBug && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <span className="text-xs font-bold text-blue-600">
                  {formatBugId(selectedBug.id)}
                </span>

                <h2 className="mt-2 text-xl font-bold text-slate-800">
                  {selectedBug.title}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {selectedBug.description || "No description provided."}
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <div className="flex flex-wrap gap-2">
                <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${severityStyle[selectedBug.severity]}`}>
                  {selectedBug.severity} Severity
                </span>

                <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${priorityStyle[selectedBug.priority]}`}>
                  {selectedBug.priority} Priority
                </span>

                <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle[selectedBug.status]}`}>
                  {selectedBug.status}
                </span>
              </div>

              <DetailField
                label="Affected Module"
                value={selectedBug.module}
              />

              <DetailField
                label="Steps to Reproduce"
                value={selectedBug.steps}
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailField
                  label="Expected Result"
                  value={selectedBug.expected}
                />

                <DetailField
                  label="Actual Result"
                  value={selectedBug.actual}
                />
              </div>

              <DetailField
                label="Root Cause"
                value={selectedBug.rootCause}
              />

              <DetailField
                label="Solution"
                value={selectedBug.solution}
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailField
                  label="Retest Result"
                  value={selectedBug.retest}
                />

                <DetailField
                  label="Evidence Reference"
                  value={selectedBug.evidence}
                />
              </div>

              <DetailField
                label="Reported Date"
                value={selectedBug.createdAt}
              />
            </div>

            <div className="flex flex-wrap justify-between gap-3 border-t border-slate-100 px-6 py-5">
              <button
                onClick={() => deleteBug(selectedBug.id)}
                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-red-500 hover:bg-red-50"
              >
                <Trash2 size={16} />
                Delete
              </button>

              <div className="flex gap-3">
                <button
                  onClick={() => loadBugIntoForm(selectedBug)}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Edit Bug
                </button>

                <button
                  onClick={closeModal}
                  className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Close
                </button>
              </div>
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
  icon: typeof Bug;
  color: "blue" | "red" | "amber" | "green";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    red: "bg-red-50 text-red-600",
    amber: "bg-amber-50 text-amber-600",
    green: "bg-emerald-50 text-emerald-600",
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

function DetailField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-400">
        {label}
      </h3>

      <div className="whitespace-pre-wrap rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
        {value || "Not provided"}
      </div>
    </div>
  );
}
