
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  GitBranch,
  Layers3,
  CircleCheck,
  Clock3,
  Circle,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Plus,
  Settings2,
  BookOpen,
  Workflow,
  Target,
  Info,
  ChevronRight,
} from "lucide-react";

type Methodology = "RAD" | "Agile" | "Waterfall" | "Custom";

type PhaseStatus = "completed" | "in-progress" | "not-started";

type Phase = {
  name: string;
  description: string;
  status: PhaseStatus;
};

const methodologyOptions = [
  {
    name: "RAD" as Methodology,
    fullName: "Rapid Application Development",
    description:
      "An iterative approach that emphasizes rapid prototyping, user feedback, and continuous improvement.",
    phases: 4,
  },
  {
    name: "Agile" as Methodology,
    fullName: "Agile Development",
    description:
      "An adaptive approach that organizes development into iterative cycles and continuous collaboration.",
    phases: 4,
  },
  {
    name: "Waterfall" as Methodology,
    fullName: "Waterfall Development",
    description:
      "A sequential development approach where each phase is completed before the next phase begins.",
    phases: 5,
  },
  {
    name: "Custom" as Methodology,
    fullName: "Custom Methodology",
    description:
      "Create and organize your own development stages according to project requirements.",
    phases: 0,
  },
];

const defaultPhases: Record<Exclude<Methodology, "Custom">, Phase[]> = {
  RAD: [
    {
      name: "Requirement Planning",
      description:
        "Identify project problems, objectives, scope, and requirements.",
      status: "not-started",
    },
    {
      name: "User Design",
      description:
        "Develop system models, interface designs, and prototypes.",
      status: "not-started",
    },
    {
      name: "Rapid Construction",
      description:
        "Build system components, implement features, and conduct testing.",
      status: "not-started",
    },
    {
      name: "Cutover",
      description:
        "Perform final testing, deployment, training, and system handover.",
      status: "not-started",
    },
  ],

  Agile: [
    {
      name: "Project Planning",
      description:
        "Define the product vision, requirements, and initial backlog.",
      status: "not-started",
    },
    {
      name: "Sprint Design",
      description:
        "Organize sprint objectives, tasks, and technical solutions.",
      status: "not-started",
    },
    {
      name: "Development & Testing",
      description:
        "Implement features and validate them through iterative testing.",
      status: "not-started",
    },
    {
      name: "Review & Release",
      description:
        "Evaluate sprint results and prepare product releases.",
      status: "not-started",
    },
  ],

  Waterfall: [
    {
      name: "Requirements Analysis",
      description:
        "Gather and document all functional and non-functional requirements.",
      status: "not-started",
    },
    {
      name: "System Design",
      description:
        "Prepare architecture, database, and interface specifications.",
      status: "not-started",
    },
    {
      name: "Implementation",
      description:
        "Develop the system based on the approved design.",
      status: "not-started",
    },
    {
      name: "Testing",
      description:
        "Verify system functionality and identify defects.",
      status: "not-started",
    },
    {
      name: "Deployment & Maintenance",
      description:
        "Release the system and maintain its operation.",
      status: "not-started",
    },
  ],
};

function getStatusIcon(status: PhaseStatus) {
  if (status === "completed") {
    return <CircleCheck size={19} className="text-emerald-600" />;
  }

  if (status === "in-progress") {
    return <Clock3 size={19} className="text-blue-600" />;
  }

  return <Circle size={19} className="text-slate-300" />;
}

function getStatusLabel(status: PhaseStatus) {
  if (status === "completed") return "Completed";
  if (status === "in-progress") return "In Progress";
  return "Not Started";
}

export default function MethodologyPage() {
  const [selectedMethodology, setSelectedMethodology] =
    useState<Methodology | "">("");

  const [phases, setPhases] = useState<Phase[]>([]);
  const [notes, setNotes] = useState("");

  const completedPhases = phases.filter(
    (phase) => phase.status === "completed"
  ).length;

  const progress =
    phases.length > 0
      ? Math.round((completedPhases / phases.length) * 100)
      : 0;

  function handleMethodologyChange(value: Methodology) {
    setSelectedMethodology(value);

    if (value === "Custom") {
      setPhases([]);
    } else {
      setPhases(
        defaultPhases[value].map((phase) => ({ ...phase }))
      );
    }
  }

  function updatePhaseStatus(index: number, status: PhaseStatus) {
    setPhases((previous) =>
      previous.map((phase, i) =>
        i === index ? { ...phase, status } : phase
      )
    );
  }

  function addCustomPhase() {
    setPhases((previous) => [
      ...previous,
      {
        name: "",
        description: "",
        status: "not-started",
      },
    ]);
  }

  function updateCustomPhase(
    index: number,
    field: "name" | "description",
    value: string
  ) {
    setPhases((previous) =>
      previous.map((phase, i) =>
        i === index ? { ...phase, [field]: value } : phase
      )
    );
  }

  const selectedOption = methodologyOptions.find(
    (item) => item.name === selectedMethodology
  );

  return (
    <div className="min-h-screen bg-slate-50 px-8 py-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm text-slate-400">
              Workspace / Development Methodology
            </p>

            <h1 className="text-2xl font-bold text-slate-900">
              Development Methodology
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Define, organize, and monitor your software development process.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
            <GitBranch size={17} className="text-blue-600" />
            Methodology Workspace
          </div>
        </div>

        {/* Intro Banner */}
        <section className="mb-8 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-6">
          <div className="flex items-start gap-4">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <Workflow size={24} />
            </div>

            <div className="max-w-3xl">
              <h2 className="font-bold text-slate-900">
                Structure Your Development Process
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Choose a development methodology that fits your project.
                Organize its phases, record progress, and keep track of
                your development activities in one place.
              </p>
            </div>
          </div>
        </section>

        {/* Summary */}
        <section className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center gap-2 text-slate-500">
              <GitBranch size={18} />
              <span className="text-sm">Selected Methodology</span>
            </div>

            <h3 className="text-xl font-bold text-slate-900">
              {selectedMethodology || "Not Selected"}
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              Current development approach
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center gap-2 text-slate-500">
              <Layers3 size={18} />
              <span className="text-sm">Total Phases</span>
            </div>

            <h3 className="text-xl font-bold text-slate-900">
              {phases.length}
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              Defined development phases
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-3 flex items-center gap-2 text-slate-500">
              <Target size={18} />
              <span className="text-sm">Phase Completion</span>
            </div>

            <h3 className="text-xl font-bold text-slate-900">
              {progress}%
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              Based on completed phases
            </p>
          </div>
        </section>

        {/* Methodology Selection */}
        <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="mb-6">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Settings2 size={21} />
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Methodology Selection
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Select the approach used for your project.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {methodologyOptions.map((item) => {
              const isSelected = selectedMethodology === item.name;

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => handleMethodologyChange(item.name)}
                  className={`rounded-xl border p-5 text-left transition ${
                    isSelected
                      ? "border-blue-500 bg-blue-50/50 ring-2 ring-blue-100"
                      : "border-slate-200 hover:border-blue-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`rounded-xl p-2.5 ${
                          isSelected
                            ? "bg-blue-100 text-blue-600"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        <GitBranch size={20} />
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900">
                          {item.name}
                        </h3>

                        <p className="text-xs text-slate-400">
                          {item.fullName}
                        </p>
                      </div>
                    </div>

                    {isSelected && (
                      <CircleCheck
                        size={20}
                        className="text-blue-600"
                      />
                    )}
                  </div>

                  <p className="text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-xs text-slate-400">
                      {item.phases > 0
                        ? `${item.phases} predefined phases`
                        : "Flexible phases"}
                    </span>

                    <span className="text-xs font-semibold text-blue-600">
                      {isSelected ? "Selected" : "Select Methodology"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Selected Methodology Details */}
        {selectedOption ? (
          <>
            <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6">
              <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <BookOpen size={19} className="text-blue-600" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                      Selected Approach
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-900">
                    {selectedOption.fullName}
                  </h2>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                    {selectedOption.description}
                  </p>
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                  {selectedMethodology}
                </span>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-700">
                    Development Progress
                  </span>

                  <span className="text-sm font-bold text-blue-600">
                    {progress}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  {completedPhases} of {phases.length} phases completed
                </p>
              </div>
            </section>

            {/* Development Phases */}
            <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-bold text-slate-900">
                    Development Phases
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Manage the stages of your development process.
                  </p>
                </div>

                {selectedMethodology === "Custom" && (
                  <button
                    type="button"
                    onClick={addCustomPhase}
                    className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    <Plus size={16} />
                    Add Phase
                  </button>
                )}
              </div>

              {phases.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-5 py-12 text-center">
                  <Layers3
                    size={28}
                    className="mx-auto mb-3 text-slate-400"
                  />

                  <h3 className="font-semibold text-slate-700">
                    No phases defined
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Add your first custom development phase.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {phases.map((phase, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-slate-200 p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex flex-1 items-start gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-slate-600">
                            {String(index + 1).padStart(2, "0")}
                          </div>

                          <div className="min-w-0 flex-1">
                            {selectedMethodology === "Custom" ? (
                              <div className="space-y-2">
                                <input
                                  value={phase.name}
                                  onChange={(e) =>
                                    updateCustomPhase(
                                      index,
                                      "name",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Phase name"
                                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold outline-none focus:border-blue-400"
                                />

                                <textarea
                                  value={phase.description}
                                  onChange={(e) =>
                                    updateCustomPhase(
                                      index,
                                      "description",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Describe this development phase..."
                                  rows={2}
                                  className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-400"
                                />
                              </div>
                            ) : (
                              <>
                                <h3 className="text-sm font-semibold text-slate-800">
                                  {phase.name}
                                </h3>

                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                  {phase.description}
                                </p>
                              </>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {getStatusIcon(phase.status)}

                          <select
                            value={phase.status}
                            onChange={(e) =>
                              updatePhaseStatus(
                                index,
                                e.target.value as PhaseStatus
                              )
                            }
                            className="rounded-lg border border-slate-200 bg-white px-2 py-2 text-xs text-slate-600 outline-none focus:border-blue-400"
                          >
                            <option value="not-started">
                              Not Started
                            </option>
                            <option value="in-progress">
                              In Progress
                            </option>
                            <option value="completed">
                              Completed
                            </option>
                          </select>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Methodology Notes */}
            <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                  <FileText size={20} />
                </div>

                <div>
                  <h2 className="font-bold text-slate-900">
                    Methodology Notes
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Record the reasons and considerations behind your choice.
                  </p>
                </div>
              </div>

              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={5}
                placeholder="Write your methodology rationale, adjustments, or additional notes..."
                className="w-full resize-y rounded-xl border border-slate-200 px-4 py-3 text-sm leading-6 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </section>

            {/* Information */}
            <div className="mb-8 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <Info
                size={19}
                className="mt-0.5 shrink-0 text-blue-600"
              />

              <p className="text-sm leading-6 text-blue-800">
                Changes are currently held in the page state. Methodology,
                phase statuses, and notes will be connected to project
                storage after backend integration.
              </p>
            </div>
          </>
        ) : (
          <section className="mb-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <GitBranch size={26} />
            </div>

            <h2 className="font-semibold text-slate-900">
              Choose Your Development Methodology
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Select one of the available methodologies above to view
              its development phases and progress management.
            </p>
          </section>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-200 pt-5">
          <p className="text-xs text-slate-400">
            TA Notes — Development Methodology Workspace
          </p>

          <Link
            href="/dashboard/projects"
            className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
          >
            View Projects
            <ArrowUpRight size={16} />
          </Link>
        </div>

      </div>
    </div>
  );
}
