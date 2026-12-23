
"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  TestTube2,
  ClipboardCheck,
  CheckCircle2,
  XCircle,
  Clock3,
  Ban,
  X,
  Trash2,
  ChevronRight,
  CalendarDays,
  FileText,
  Layers3,
  RefreshCw,
  ListChecks,
  CircleDot,
  Pencil,
  Filter,
  ExternalLink,
} from "lucide-react";

type TestStatus = "Not Tested" | "Pass" | "Fail" | "Blocked";
type TestPriority = "High" | "Medium" | "Low";
type TestType = "Functional" | "Non-Functional" | "Integration" | "Usability" | "Security" | "Performance";

type TestCase = {
  id: number;
  scenario: string;
  title: string;
  description: string;
  module: string;
  type: TestType;
  priority: TestPriority;
  precondition: string;
  steps: string;
  testData: string;
  expected: string;
  actual: string;
  status: TestStatus;
  evidence: string;
  tester: string;
  executionDate: string;
  retest: string;
};

const statuses: TestStatus[] = [
  "Not Tested",
  "Pass",
  "Fail",
  "Blocked",
];

const priorities: TestPriority[] = [
  "High",
  "Medium",
  "Low",
];

const testTypes: TestType[] = [
  "Functional",
  "Non-Functional",
  "Integration",
  "Usability",
  "Security",
  "Performance",
];

const statusStyles: Record<TestStatus, string> = {
  "Not Tested": "bg-slate-100 text-slate-600",
  Pass: "bg-emerald-50 text-emerald-700",
  Fail: "bg-red-50 text-red-600",
  Blocked: "bg-amber-50 text-amber-700",
};

const priorityStyles: Record<TestPriority, string> = {
  High: "bg-red-50 text-red-600",
  Medium: "bg-amber-50 text-amber-700",
  Low: "bg-slate-100 text-slate-600",
};

type ModalMode = "create" | "edit" | "detail" | null;

export default function TestingPage() {
  const [testCases, setTestCases] = useState<TestCase[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  const [modal, setModal] = useState<ModalMode>(null);
  const [selectedCase, setSelectedCase] = useState<TestCase | null>(null);

  const [scenario, setScenario] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [module, setModule] = useState("");
  const [type, setType] = useState<TestType>("Functional");
  const [priority, setPriority] = useState<TestPriority>("Medium");
  const [precondition, setPrecondition] = useState("");
  const [steps, setSteps] = useState("");
  const [testData, setTestData] = useState("");
  const [expected, setExpected] = useState("");
  const [actual, setActual] = useState("");
  const [status, setStatus] = useState<TestStatus>("Not Tested");
  const [evidence, setEvidence] = useState("");
  const [tester, setTester] = useState("");
  const [executionDate, setExecutionDate] = useState("");
  const [retest, setRetest] = useState("");

  const total = testCases.length;
  const passed = testCases.filter((item) => item.status === "Pass").length;
  const failed = testCases.filter((item) => item.status === "Fail").length;
  const blocked = testCases.filter((item) => item.status === "Blocked").length;
  const notTested = testCases.filter(
    (item) => item.status === "Not Tested"
  ).length;

  const executed = passed + failed + blocked;
  const passRate = executed > 0
    ? Math.round((passed / executed) * 100)
    : 0;

  const filteredCases = useMemo(() => {
    const keyword = search.toLowerCase();

    return testCases.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(keyword) ||
        item.scenario.toLowerCase().includes(keyword) ||
        item.module.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword) ||
        `TC-${String(item.id).padStart(4, "0")}`.toLowerCase().includes(keyword);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesType =
        typeFilter === "All" || item.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [testCases, search, statusFilter, typeFilter]);

  function formatId(id: number) {
    return `TC-${String(id).padStart(4, "0")}`;
  }

  function resetForm() {
    setScenario("");
    setTitle("");
    setDescription("");
    setModule("");
    setType("Functional");
    setPriority("Medium");
    setPrecondition("");
    setSteps("");
    setTestData("");
    setExpected("");
    setActual("");
    setStatus("Not Tested");
    setEvidence("");
    setTester("");
    setExecutionDate("");
    setRetest("");
  }

  function closeModal() {
    setModal(null);
    setSelectedCase(null);
    resetForm();
  }

  function openCreate() {
    resetForm();
    setModal("create");
  }

  function openDetail(item: TestCase) {
    setSelectedCase(item);
    setModal("detail");
  }

  function openEdit(item: TestCase) {
    setSelectedCase(item);
    setScenario(item.scenario);
    setTitle(item.title);
    setDescription(item.description);
    setModule(item.module);
    setType(item.type);
    setPriority(item.priority);
    setPrecondition(item.precondition);
    setSteps(item.steps);
    setTestData(item.testData);
    setExpected(item.expected);
    setActual(item.actual);
    setStatus(item.status);
    setEvidence(item.evidence);
    setTester(item.tester);
    setExecutionDate(item.executionDate);
    setRetest(item.retest);
    setModal("edit");
  }

  function saveTestCase() {
    if (!title.trim() || !scenario.trim()) return;

    const newCase: TestCase = {
      id: modal === "edit" && selectedCase
        ? selectedCase.id
        : Date.now(),
      scenario: scenario.trim(),
      title: title.trim(),
      description: description.trim(),
      module: module.trim(),
      type,
      priority,
      precondition,
      steps,
      testData,
      expected,
      actual,
      status,
      evidence,
      tester,
      executionDate,
      retest,
    };

    if (modal === "edit" && selectedCase) {
      setTestCases((current) =>
        current.map((item) =>
          item.id === selectedCase.id ? newCase : item
        )
      );
    } else {
      setTestCases((current) => [newCase, ...current]);
    }

    closeModal();
  }

  function deleteTestCase(id: number) {
    setTestCases((current) =>
      current.filter((item) => item.id !== id)
    );
    closeModal();
  }

  function updateTestStatus(id: number, newStatus: TestStatus) {
    setTestCases((current) =>
      current.map((item) =>
        item.id === id
          ? {
              ...item,
              status: newStatus,
              executionDate: new Date().toISOString().slice(0, 10),
            }
          : item
      )
    );

    if (selectedCase?.id === id) {
      setSelectedCase((current) =>
        current
          ? {
              ...current,
              status: newStatus,
              executionDate: new Date().toISOString().slice(0, 10),
            }
          : current
      );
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
              <span className="text-blue-600">Testing & QA</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Testing & QA
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Plan, execute, and evaluate software testing activities.
            </p>
          </div>

          <button
            onClick={openCreate}
            className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={18} />
            Create Test Case
          </button>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Test Cases"
            value={total}
            icon={ClipboardCheck}
            color="blue"
          />

          <StatCard
            title="Passed"
            value={passed}
            icon={CheckCircle2}
            color="green"
          />

          <StatCard
            title="Failed"
            value={failed}
            icon={XCircle}
            color="red"
          />

          <StatCard
            title="Blocked"
            value={blocked}
            icon={Ban}
            color="amber"
          />
        </div>

        {/* EXECUTION SUMMARY */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-slate-800">
                Test Execution Summary
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Overview of the current testing results.
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p className="text-xs text-slate-400">Pass Rate</p>
              <p className="mt-1 text-3xl font-bold text-emerald-600">
                {passRate}%
              </p>
            </div>
          </div>

          <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-100">
            <div className="flex h-full w-full">
              {total > 0 && (
                <>
                  <div
                    className="h-full bg-emerald-500"
                    style={{ width: `${(passed / total) * 100}%` }}
                  />
                  <div
                    className="h-full bg-red-500"
                    style={{ width: `${(failed / total) * 100}%` }}
                  />
                  <div
                    className="h-full bg-amber-400"
                    style={{ width: `${(blocked / total) * 100}%` }}
                  />
                  <div
                    className="h-full bg-slate-300"
                    style={{ width: `${(notTested / total) * 100}%` }}
                  />
                </>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
            {[
              { label: "Passed", value: passed, color: "bg-emerald-500" },
              { label: "Failed", value: failed, color: "bg-red-500" },
              { label: "Blocked", value: blocked, color: "bg-amber-400" },
              { label: "Not Tested", value: notTested, color: "bg-slate-300" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${item.color}`} />
                <span className="text-xs text-slate-500">
                  {item.label}
                </span>
                <span className="text-xs font-bold text-slate-700">
                  {item.value}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs text-slate-400">
            Pass rate is calculated from executed cases (Pass, Fail, and Blocked).
            Not Tested cases are excluded from the pass-rate denominator.
          </p>
        </section>

        {/* TEST CASES */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:px-6">
            <div>
              <h2 className="text-lg font-bold text-slate-800">
                Test Cases
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Manage test scenarios and execution results.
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
                  placeholder="Search test cases..."
                  className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-4 text-sm outline-none focus:border-blue-400 sm:w-56"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400"
              >
                <option value="All">All Results</option>
                {statuses.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>

              <select
                value={typeFilter}
                onChange={(event) => setTypeFilter(event.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400"
              >
                <option value="All">All Types</option>
                {testTypes.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </div>
          </div>

          {filteredCases.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-16 text-center">
              <div className="mb-4 rounded-2xl bg-blue-50 p-5 text-blue-500">
                <TestTube2 size={30} />
              </div>

              <h3 className="font-semibold text-slate-800">
                {testCases.length === 0
                  ? "No test cases created yet"
                  : "No matching test cases found"}
              </h3>

              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                {testCases.length === 0
                  ? "Create your first test case to start documenting software quality and execution results."
                  : "Try another keyword or change your selected filters."}
              </p>

              {testCases.length === 0 && (
                <button
                  onClick={openCreate}
                  className="mt-5 flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <Plus size={16} />
                  Create First Test Case
                </button>
              )}
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredCases.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 p-5 transition hover:bg-slate-50 lg:flex-row lg:items-center lg:px-6"
                >
                  <div className="flex min-w-0 items-start gap-4">
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                      <ListChecks size={21} />
                    </div>

                    <div className="min-w-0">
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-blue-600">
                          {formatId(item.id)}
                        </span>
                        <span className="text-xs text-slate-300">•</span>
                        <span className="text-xs text-slate-400">
                          {item.module || "Unspecified module"}
                        </span>
                      </div>

                      <h3 className="font-semibold text-slate-800">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-sm text-slate-500">
                        {item.scenario}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                          {item.type}
                        </span>

                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyles[item.priority]}`}>
                          {item.priority} Priority
                        </span>

                        {item.executionDate && (
                          <span className="flex items-center gap-1 text-xs text-slate-400">
                            <CalendarDays size={12} />
                            {item.executionDate}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 lg:justify-end">
                    <select
                      value={item.status}
                      onChange={(event) =>
                        updateTestStatus(
                          item.id,
                          event.target.value as TestStatus
                        )
                      }
                      className={`rounded-lg border-0 px-3 py-2 text-xs font-semibold outline-none ${statusStyles[item.status]}`}
                    >
                      {statuses.map((value) => (
                        <option key={value} value={value}>{value}</option>
                      ))}
                    </select>

                    <button
                      onClick={() => openDetail(item)}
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
              Showing {filteredCases.length} of {total} test cases
            </p>
          </div>
        </section>

        {/* TESTING GUIDELINES */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-5">
            <h2 className="font-bold text-slate-800">
              Testing Result Guidelines
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Use consistent definitions when recording test results.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "PASS",
                description: "Actual result matches the expected result.",
                icon: CheckCircle2,
                color: "bg-emerald-50 text-emerald-600",
              },
              {
                title: "FAIL",
                description: "Actual result does not match the expected result.",
                icon: XCircle,
                color: "bg-red-50 text-red-600",
              },
              {
                title: "BLOCKED",
                description: "Testing cannot continue because of a dependency or issue.",
                icon: Ban,
                color: "bg-amber-50 text-amber-600",
              },
              {
                title: "NOT TESTED",
                description: "The test case has not been executed yet.",
                icon: Clock3,
                color: "bg-slate-100 text-slate-600",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="rounded-xl border border-slate-100 p-4">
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

        {/* RETEST INFORMATION */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
          <div className="rounded-lg bg-white p-2 text-blue-600">
            <RefreshCw size={19} />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Retesting after bug fixes
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              When a failed test case is fixed, execute the same test again.
              Record the new actual result and keep the evidence reference
              to document whether the issue has been resolved.
            </p>
          </div>
        </div>
      </div>

      {/* CREATE / EDIT MODAL */}
      {(modal === "create" || modal === "edit") && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  {modal === "create" ? "Create Test Case" : "Edit Test Case"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Define the scenario, execution steps, and expected outcome.
                </p>
              </div>

              <button onClick={closeModal} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100">
                <X size={19} />
              </button>
            </div>

            <div className="space-y-6 p-6">
              <FormField label="Test Scenario" required>
                <input
                  value={scenario}
                  onChange={(event) => setScenario(event.target.value)}
                  placeholder="Example: Verify user authentication"
                  className="form-input"
                />
              </FormField>

              <FormField label="Test Case Title" required>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="Example: Login with valid credentials"
                  className="form-input"
                />
              </FormField>

              <FormField label="Description">
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={2}
                  placeholder="Describe the purpose of this test case..."
                  className="form-input resize-none"
                />
              </FormField>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <FormField label="Module">
                  <input
                    value={module}
                    onChange={(event) => setModule(event.target.value)}
                    placeholder="Module name"
                    className="form-input"
                  />
                </FormField>

                <FormField label="Test Type">
                  <select
                    value={type}
                    onChange={(event) => setType(event.target.value as TestType)}
                    className="form-input"
                  >
                    {testTypes.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Priority">
                  <select
                    value={priority}
                    onChange={(event) => setPriority(event.target.value as TestPriority)}
                    className="form-input"
                  >
                    {priorities.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </FormField>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="mb-4 font-semibold text-slate-800">
                  Test Preparation
                </h3>

                <div className="space-y-4">
                  <FormField label="Preconditions">
                    <textarea
                      value={precondition}
                      onChange={(event) => setPrecondition(event.target.value)}
                      rows={3}
                      placeholder="Conditions that must be met before testing..."
                      className="form-input resize-y"
                    />
                  </FormField>

                  <FormField label="Test Data">
                    <textarea
                      value={testData}
                      onChange={(event) => setTestData(event.target.value)}
                      rows={3}
                      placeholder="Input data, accounts, or other test values..."
                      className="form-input resize-y"
                    />
                  </FormField>

                  <FormField label="Test Steps">
                    <textarea
                      value={steps}
                      onChange={(event) => setSteps(event.target.value)}
                      rows={5}
                      placeholder={"1. Open the application\n2. Navigate to the relevant page\n3. Perform the action..."}
                      className="form-input resize-y"
                    />
                  </FormField>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <h3 className="mb-4 font-semibold text-slate-800">
                  Execution Results
                </h3>

                <div className="space-y-4">
                  <FormField label="Expected Result">
                    <textarea
                      value={expected}
                      onChange={(event) => setExpected(event.target.value)}
                      rows={3}
                      placeholder="Describe the expected system behavior..."
                      className="form-input resize-y"
                    />
                  </FormField>

                  <FormField label="Actual Result">
                    <textarea
                      value={actual}
                      onChange={(event) => setActual(event.target.value)}
                      rows={3}
                      placeholder="Describe what actually happened during testing..."
                      className="form-input resize-y"
                    />
                  </FormField>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField label="Execution Status">
                      <select
                        value={status}
                        onChange={(event) => setStatus(event.target.value as TestStatus)}
                        className="form-input"
                      >
                        {statuses.map((item) => (
                          <option key={item} value={item}>{item}</option>
                        ))}
                      </select>
                    </FormField>

                    <FormField label="Execution Date">
                      <input
                        type="date"
                        value={executionDate}
                        onChange={(event) => setExecutionDate(event.target.value)}
                        className="form-input"
                      />
                    </FormField>
                  </div>

                  <FormField label="Tester">
                    <input
                      value={tester}
                      onChange={(event) => setTester(event.target.value)}
                      placeholder="Tester name"
                      className="form-input"
                    />
                  </FormField>

                  <FormField label="Evidence Reference">
                    <input
                      value={evidence}
                      onChange={(event) => setEvidence(event.target.value)}
                      placeholder="Screenshot filename or evidence reference..."
                      className="form-input"
                    />
                  </FormField>

                  <FormField label="Retest Notes">
                    <textarea
                      value={retest}
                      onChange={(event) => setRetest(event.target.value)}
                      rows={3}
                      placeholder="Record retest details, if applicable..."
                      className="form-input resize-y"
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
                onClick={saveTestCase}
                disabled={!title.trim() || !scenario.trim()}
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {modal === "create" ? "Save Test Case" : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* DETAIL MODAL */}
      {modal === "detail" && selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <span className="text-xs font-bold text-blue-600">
                  {formatId(selectedCase.id)}
                </span>
                <h2 className="mt-2 text-xl font-bold text-slate-800">
                  {selectedCase.title}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedCase.scenario}
                </p>
              </div>

              <button onClick={closeModal} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100">
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                  {selectedCase.type}
                </span>
                <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${priorityStyles[selectedCase.priority]}`}>
                  {selectedCase.priority} Priority
                </span>
                <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[selectedCase.status]}`}>
                  {selectedCase.status}
                </span>
              </div>

              <DetailField label="Description" value={selectedCase.description} />
              <DetailField label="Module" value={selectedCase.module} />
              <DetailField label="Preconditions" value={selectedCase.precondition} />
              <DetailField label="Test Data" value={selectedCase.testData} />
              <DetailField label="Test Steps" value={selectedCase.steps} />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailField label="Expected Result" value={selectedCase.expected} />
                <DetailField label="Actual Result" value={selectedCase.actual} />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <DetailField label="Tester" value={selectedCase.tester} />
                <DetailField label="Execution Date" value={selectedCase.executionDate} />
              </div>

              <DetailField label="Evidence Reference" value={selectedCase.evidence} />
              <DetailField label="Retest Notes" value={selectedCase.retest} />
            </div>

            <div className="flex flex-wrap justify-between gap-3 border-t border-slate-100 px-6 py-5">
              <button
                onClick={() => deleteTestCase(selectedCase.id)}
                className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-red-500 hover:bg-red-50"
              >
                <Trash2 size={16} />
                Delete
              </button>

              <div className="flex gap-3">
                <button
                  onClick={() => openEdit(selectedCase)}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  <Pencil size={15} />
                  Edit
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
  icon: typeof TestTube2;
  color: "blue" | "green" | "red" | "amber";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    red: "bg-red-50 text-red-600",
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
