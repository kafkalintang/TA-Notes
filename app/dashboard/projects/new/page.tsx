
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  FolderPlus,
  FileText,
  Target,
  Layers,
  CalendarDays,
  Save,
  Info,
} from "lucide-react";

export default function NewProjectPage() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    background: "",
    objectives: "",
    scope: "",
    methodology: "",
    startDate: "",
    targetDate: "",
  });

  const [errors, setErrors] = useState("");

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.description.trim() ||
      !form.methodology
    ) {
      setErrors("Please complete all required fields.");
      return;
    }

    if (
      form.startDate &&
      form.targetDate &&
      form.targetDate < form.startDate
    ) {
      setErrors("Target date cannot be earlier than start date.");
      return;
    }

    setErrors(
      "Form validation successful. Project storage will be connected when the backend is ready."
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-8 py-8">
      <div className="mx-auto max-w-4xl">

        {/* Breadcrumb */}
        <Link
          href="/dashboard/projects"
          className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 transition hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Projects
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-600">
            <FolderPlus size={27} />
          </div>

          <h1 className="text-2xl font-bold text-slate-900">
            Create New Project
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Set up your project workspace and define its initial information.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Basic Information */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <FileText size={20} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">
                  Basic Information
                </h2>
                <p className="text-xs text-slate-500">
                  General details about your project.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Project Name <span className="text-red-500">*</span>
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter project name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Project Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Describe your project briefly..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>
            </div>
          </section>

          {/* Project Planning */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <Target size={20} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">
                  Project Planning
                </h2>
                <p className="text-xs text-slate-500">
                  Define the background, objectives, and scope.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Background / Problem Statement
                </label>
                <textarea
                  name="background"
                  value={form.background}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Explain the background or problems that lead to this project..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Project Objectives
                </label>
                <textarea
                  name="objectives"
                  value={form.objectives}
                  onChange={handleChange}
                  rows={3}
                  placeholder="What do you want to achieve?"
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Project Scope
                </label>
                <textarea
                  name="scope"
                  value={form.scope}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Define the boundaries and features of your project..."
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>
          </section>

          {/* Development Setup */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                <Layers size={20} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">
                  Development Setup
                </h2>
                <p className="text-xs text-slate-500">
                  Choose the methodology used in this project.
                </p>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Development Methodology{" "}
                <span className="text-red-500">*</span>
              </label>

              <select
                name="methodology"
                value={form.methodology}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select methodology</option>
                <option value="RAD">Rapid Application Development (RAD)</option>
                <option value="Agile">Agile</option>
                <option value="Waterfall">Waterfall</option>
                <option value="Custom">Custom Methodology</option>
              </select>
            </div>
          </section>

          {/* Timeline */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                <CalendarDays size={20} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">
                  Project Timeline
                </h2>
                <p className="text-xs text-slate-500">
                  Set your project schedule.
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Start Date
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={form.startDate}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Target Completion Date
                </label>
                <input
                  type="date"
                  name="targetDate"
                  value={form.targetDate}
                  min={form.startDate || undefined}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>
          </section>

          {/* Information */}
          <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
            <Info size={19} className="mt-0.5 shrink-0 text-blue-600" />
            <p className="text-sm leading-6 text-blue-800">
              Project information will be saved to your workspace after
              the backend integration is completed.
            </p>
          </div>

          {/* Validation Message */}
          {errors && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              {errors}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap justify-end gap-3 pb-8">
            <Link
              href="/dashboard/projects"
              className="rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Save size={17} />
              Validate Project
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
