
"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  ListChecks,
  Clock3,
  CheckCircle2,
  Circle,
  Flag,
  CalendarDays,
  X,
  MoreHorizontal,
  Target,
  AlertCircle,
  Layers3,
  Trash2,
} from "lucide-react";

type TaskStatus = "To Do" | "In Progress" | "Completed";
type Priority = "Low" | "Medium" | "High";

type Task = {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  dueDate: string;
};

type MilestoneStatus = "Upcoming" | "In Progress" | "Completed";

type Milestone = {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  status: MilestoneStatus;
};

type ModalType = "task" | "milestone" | null;

const taskStatusOptions: TaskStatus[] = [
  "To Do",
  "In Progress",
  "Completed",
];

const priorityOptions: Priority[] = ["Low", "Medium", "High"];

const taskStatusStyle: Record<TaskStatus, string> = {
  "To Do": "bg-slate-100 text-slate-600",
  "In Progress": "bg-blue-50 text-blue-700",
  Completed: "bg-emerald-50 text-emerald-700",
};

const priorityStyle: Record<Priority, string> = {
  Low: "bg-slate-100 text-slate-600",
  Medium: "bg-amber-50 text-amber-700",
  High: "bg-red-50 text-red-600",
};

const milestoneStatusStyle: Record<MilestoneStatus, string> = {
  Upcoming: "bg-slate-100 text-slate-600",
  "In Progress": "bg-blue-50 text-blue-700",
  Completed: "bg-emerald-50 text-emerald-700",
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [milestones, setMilestones] = useState<Milestone[]>([]);

  const [activeTab, setActiveTab] = useState<"tasks" | "milestones">("tasks");
  const [modal, setModal] = useState<ModalType>(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskStatus, setTaskStatus] = useState<TaskStatus>("To Do");
  const [taskPriority, setTaskPriority] = useState<Priority>("Medium");
  const [taskDueDate, setTaskDueDate] = useState("");

  const [milestoneTitle, setMilestoneTitle] = useState("");
  const [milestoneDescription, setMilestoneDescription] = useState("");
  const [milestoneDueDate, setMilestoneDueDate] = useState("");
  const [milestoneStatus, setMilestoneStatus] =
    useState<MilestoneStatus>("Upcoming");

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const todoTasks = tasks.filter(
    (task) => task.status === "To Do"
  ).length;

  const taskProgress =
    tasks.length > 0
      ? Math.round((completedTasks / tasks.length) * 100)
      : 0;

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        task.title.toLowerCase().includes(keyword) ||
        task.description.toLowerCase().includes(keyword);

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, search, statusFilter, priorityFilter]);

  const completedMilestones = milestones.filter(
    (item) => item.status === "Completed"
  ).length;

  function resetTaskForm() {
    setTaskTitle("");
    setTaskDescription("");
    setTaskStatus("To Do");
    setTaskPriority("Medium");
    setTaskDueDate("");
  }

  function resetMilestoneForm() {
    setMilestoneTitle("");
    setMilestoneDescription("");
    setMilestoneDueDate("");
    setMilestoneStatus("Upcoming");
  }

  function closeModal() {
    setModal(null);
    resetTaskForm();
    resetMilestoneForm();
  }

  function addTask() {
    if (!taskTitle.trim()) return;

    const newTask: Task = {
      id: Date.now(),
      title: taskTitle.trim(),
      description: taskDescription.trim(),
      status: taskStatus,
      priority: taskPriority,
      dueDate: taskDueDate,
    };

    setTasks((current) => [newTask, ...current]);
    closeModal();
  }

  function addMilestone() {
    if (!milestoneTitle.trim()) return;

    const newMilestone: Milestone = {
      id: Date.now(),
      title: milestoneTitle.trim(),
      description: milestoneDescription.trim(),
      dueDate: milestoneDueDate,
      status: milestoneStatus,
    };

    setMilestones((current) => [newMilestone, ...current]);
    closeModal();
  }

  function updateTaskStatus(id: number, status: TaskStatus) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  }

  function updateMilestoneStatus(
    id: number,
    status: MilestoneStatus
  ) {
    setMilestones((current) =>
      current.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  }

  function deleteTask(id: number) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function deleteMilestone(id: number) {
    setMilestones((current) =>
      current.filter((item) => item.id !== id)
    );
  }

  function formatDate(date: string) {
    if (!date) return "No due date";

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
              <span>Workspace</span>
              <span>/</span>
              <span className="text-blue-600">Tasks & Milestones</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Tasks & Milestones
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Plan your work, manage priorities, and track project progress.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setModal("milestone")}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Flag size={17} />
              Add Milestone
            </button>

            <button
              onClick={() => setModal("task")}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              <Plus size={18} />
              Add Task
            </button>
          </div>
        </div>

        {/* STATISTICS */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Tasks"
            value={tasks.length}
            icon={ListChecks}
            color="blue"
          />

          <StatCard
            title="To Do"
            value={todoTasks}
            icon={Circle}
            color="slate"
          />

          <StatCard
            title="In Progress"
            value={inProgressTasks}
            icon={Clock3}
            color="amber"
          />

          <StatCard
            title="Completed"
            value={completedTasks}
            icon={CheckCircle2}
            color="green"
          />
        </div>

        {/* PROGRESS OVERVIEW */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <Target size={19} className="text-blue-600" />
                <h2 className="font-bold text-slate-800">
                  Task Progress
                </h2>
              </div>

              <p className="mt-1 text-sm text-slate-500">
                Overall completion of your recorded tasks.
              </p>
            </div>

            <div className="text-left sm:text-right">
              <h3 className="text-3xl font-bold text-blue-600">
                {taskProgress}%
              </h3>
              <p className="text-xs text-slate-400">
                {completedTasks} of {tasks.length} completed
              </p>
            </div>
          </div>

          <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500"
              style={{ width: `${taskProgress}%` }}
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-5 text-xs text-slate-500">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-slate-400" />
              To Do: {todoTasks}
            </span>

            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              In Progress: {inProgressTasks}
            </span>

            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Completed: {completedTasks}
            </span>
          </div>
        </section>

        {/* TABS */}
        <section className="space-y-5">
          <div className="flex items-center gap-6 border-b border-slate-200">
            <button
              onClick={() => setActiveTab("tasks")}
              className={`border-b-2 pb-3 text-sm font-semibold transition ${
                activeTab === "tasks"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-slate-400 hover:text-slate-700"
              }`}
            >
              Tasks ({tasks.length})
            </button>

            <button
              onClick={() => setActiveTab("milestones")}
              className={`border-b-2 pb-3 text-sm font-semibold transition ${
                activeTab === "milestones"
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-slate-400 hover:text-slate-700"
              }`}
            >
              Milestones ({milestones.length})
            </button>
          </div>

          {activeTab === "tasks" ? (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

              {/* TASK TOOLBAR */}
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
                <div>
                  <h2 className="font-bold text-slate-800">
                    Task List
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Manage and monitor your project tasks.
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
                      placeholder="Search tasks..."
                      className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-4 text-sm outline-none focus:border-blue-400 sm:w-52"
                    />
                  </div>

                  <select
                    value={statusFilter}
                    onChange={(event) => setStatusFilter(event.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400"
                  >
                    <option value="All">All Status</option>
                    {taskStatusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>

                  <select
                    value={priorityFilter}
                    onChange={(event) => setPriorityFilter(event.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-400"
                  >
                    <option value="All">All Priority</option>
                    {priorityOptions.map((priority) => (
                      <option key={priority} value={priority}>
                        {priority}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* TASK CONTENT */}
              {filteredTasks.length === 0 ? (
                <EmptyState
                  title={
                    tasks.length === 0
                      ? "No tasks created yet"
                      : "No matching tasks found"
                  }
                  description={
                    tasks.length === 0
                      ? "Create your first task to start organizing your project activities."
                      : "Try changing the search keyword or selected filters."
                  }
                  onClick={() => setModal("task")}
                  buttonLabel="Create First Task"
                />
              ) : (
                <div className="divide-y divide-slate-100">
                  {filteredTasks.map((task) => (
                    <div
                      key={task.id}
                      className="flex flex-col justify-between gap-4 p-5 transition hover:bg-slate-50 lg:flex-row lg:items-center"
                    >
                      <div className="flex min-w-0 items-start gap-4">
                        <div
                          className={`mt-1 rounded-lg p-2 ${
                            task.status === "Completed"
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-blue-50 text-blue-600"
                          }`}
                        >
                          {task.status === "Completed" ? (
                            <CheckCircle2 size={19} />
                          ) : (
                            <ListChecks size={19} />
                          )}
                        </div>

                        <div className="min-w-0">
                          <h3
                            className={`font-semibold ${
                              task.status === "Completed"
                                ? "text-slate-400 line-through"
                                : "text-slate-800"
                            }`}
                          >
                            {task.title}
                          </h3>

                          <p className="mt-1 text-sm text-slate-500">
                            {task.description || "No description provided."}
                          </p>

                          <div className="mt-3 flex flex-wrap items-center gap-3">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyle[task.priority]}`}
                            >
                              {task.priority} Priority
                            </span>

                            <span className="flex items-center gap-1 text-xs text-slate-400">
                              <CalendarDays size={13} />
                              {formatDate(task.dueDate)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3 lg:justify-end">
                        <select
                          value={task.status}
                          onChange={(event) =>
                            updateTaskStatus(
                              task.id,
                              event.target.value as TaskStatus
                            )
                          }
                          className={`rounded-lg border-0 px-3 py-2 text-xs font-semibold outline-none ${taskStatusStyle[task.status]}`}
                        >
                          {taskStatusOptions.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>

                        <button
                          onClick={() => deleteTask(task.id)}
                          title="Delete task"
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t border-slate-100 px-5 py-4">
                <p className="text-xs text-slate-400">
                  Showing {filteredTasks.length} of {tasks.length} tasks
                </p>
              </div>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-bold text-slate-800">
                    Project Milestones
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Track important project targets and achievements.
                  </p>
                </div>

                <div className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
                  {completedMilestones} / {milestones.length} completed
                </div>
              </div>

              {milestones.length === 0 ? (
                <EmptyState
                  title="No milestones created yet"
                  description="Add milestones to define important targets and checkpoints for your project."
                  onClick={() => setModal("milestone")}
                  buttonLabel="Create First Milestone"
                />
              ) : (
                <div className="divide-y divide-slate-100">
                  {milestones.map((milestone) => (
                    <div
                      key={milestone.id}
                      className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                    >
                      <div className="flex items-start gap-4">
                        <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                          <Flag size={20} />
                        </div>

                        <div>
                          <h3 className="font-semibold text-slate-800">
                            {milestone.title}
                          </h3>

                          <p className="mt-1 text-sm text-slate-500">
                            {milestone.description || "No description provided."}
                          </p>

                          <p className="mt-3 flex items-center gap-1 text-xs text-slate-400">
                            <CalendarDays size={13} />
                            {formatDate(milestone.dueDate)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3 sm:justify-end">
                        <select
                          value={milestone.status}
                          onChange={(event) =>
                            updateMilestoneStatus(
                              milestone.id,
                              event.target.value as MilestoneStatus
                            )
                          }
                          className={`rounded-lg border-0 px-3 py-2 text-xs font-semibold outline-none ${milestoneStatusStyle[milestone.status]}`}
                        >
                          <option value="Upcoming">Upcoming</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Completed">Completed</option>
                        </select>

                        <button
                          onClick={() => deleteMilestone(milestone.id)}
                          title="Delete milestone"
                          className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-500"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* INFORMATION */}
        <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
          <div className="rounded-lg bg-white p-2 text-blue-600">
            <AlertCircle size={19} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Organize tasks into achievable milestones
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Tasks represent individual activities, while milestones represent
              important project targets. Use both to monitor your development
              progress more effectively.
            </p>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h2 className="text-lg font-bold text-slate-800">
                  {modal === "task" ? "Create New Task" : "Create Milestone"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {modal === "task"
                    ? "Add an activity to your task list."
                    : "Define an important project checkpoint."}
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-6">
              {modal === "task" ? (
                <>
                  <FormField label="Task Title" required>
                    <input
                      value={taskTitle}
                      onChange={(event) => setTaskTitle(event.target.value)}
                      placeholder="Enter task title"
                      className="form-input"
                    />
                  </FormField>

                  <FormField label="Description">
                    <textarea
                      value={taskDescription}
                      onChange={(event) =>
                        setTaskDescription(event.target.value)
                      }
                      rows={3}
                      placeholder="Describe the task..."
                      className="form-input resize-none"
                    />
                  </FormField>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <FormField label="Priority">
                      <select
                        value={taskPriority}
                        onChange={(event) =>
                          setTaskPriority(event.target.value as Priority)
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
                        value={taskStatus}
                        onChange={(event) =>
                          setTaskStatus(event.target.value as TaskStatus)
                        }
                        className="form-input"
                      >
                        {taskStatusOptions.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </FormField>
                  </div>

                  <FormField label="Due Date">
                    <input
                      type="date"
                      value={taskDueDate}
                      onChange={(event) => setTaskDueDate(event.target.value)}
                      className="form-input"
                    />
                  </FormField>
                </>
              ) : (
                <>
                  <FormField label="Milestone Title" required>
                    <input
                      value={milestoneTitle}
                      onChange={(event) =>
                        setMilestoneTitle(event.target.value)
                      }
                      placeholder="Enter milestone title"
                      className="form-input"
                    />
                  </FormField>

                  <FormField label="Description">
                    <textarea
                      value={milestoneDescription}
                      onChange={(event) =>
                        setMilestoneDescription(event.target.value)
                      }
                      rows={3}
                      placeholder="Describe this milestone..."
                      className="form-input resize-none"
                    />
                  </FormField>

                  <FormField label="Target Date">
                    <input
                      type="date"
                      value={milestoneDueDate}
                      onChange={(event) =>
                        setMilestoneDueDate(event.target.value)
                      }
                      className="form-input"
                    />
                  </FormField>

                  <FormField label="Status">
                    <select
                      value={milestoneStatus}
                      onChange={(event) =>
                        setMilestoneStatus(
                          event.target.value as MilestoneStatus
                        )
                      }
                      className="form-input"
                    >
                      <option value="Upcoming">Upcoming</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </FormField>
                </>
              )}
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 px-6 py-5">
              <button
                onClick={closeModal}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={modal === "task" ? addTask : addMilestone}
                disabled={
                  modal === "task"
                    ? !taskTitle.trim()
                    : !milestoneTitle.trim()
                }
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {modal === "task" ? "Create Task" : "Create Milestone"}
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
  icon: typeof ListChecks;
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

function EmptyState({
  title,
  description,
  onClick,
  buttonLabel,
}: {
  title: string;
  description: string;
  onClick: () => void;
  buttonLabel: string;
}) {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      <div className="mb-4 rounded-2xl bg-blue-50 p-5 text-blue-500">
        <Layers3 size={30} />
      </div>

      <h3 className="font-semibold text-slate-800">{title}</h3>

      <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
        {description}
      </p>

      <button
        onClick={onClick}
        className="mt-5 flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        <Plus size={16} />
        {buttonLabel}
      </button>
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
