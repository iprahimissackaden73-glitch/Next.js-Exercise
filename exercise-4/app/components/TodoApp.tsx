
"use client";

import { useMemo, useState, useTransition } from "react";
import { createTodo } from "@/app/actions/create";
import { updateTodo } from "@/app/actions/update";
import { toggleTodo } from "@/app/actions/toggle";
import { deleteTodo } from "@/app/actions/delete";
import type { Todo, TodoFilter } from "@/app/types/todo";

interface TodoAppProps {
  initialTodos: Todo[];
}

export default function TodoApp({ initialTodos }: TodoAppProps) {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [filter, setFilter] = useState<TodoFilter>("all");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const completedCount = todos.filter((todo) => todo.completed).length;
  const activeCount = todos.length - completedCount;

  const progress =
    todos.length === 0
      ? 0
      : Math.round((completedCount / todos.length) * 100);

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchesFilter =
        filter === "all" ||
        (filter === "active" && !todo.completed) ||
        (filter === "completed" && todo.completed);

      const searchText = search.toLowerCase();

      const matchesSearch =
        todo.title.toLowerCase().includes(searchText) ||
        todo.description.toLowerCase().includes(searchText);

      return matchesFilter && matchesSearch;
    });
  }, [todos, filter, search]);

  function handleCreate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    startTransition(async () => {
      try {
        const newTodo = await createTodo(title, description);

        setTodos((current) => [newTodo, ...current]);
        setTitle("");
        setDescription("");
        setShowForm(false);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Could not create todo."
        );
      }
    });
  }

  function startEditing(todo: Todo) {
    setEditingId(todo._id);
    setEditTitle(todo.title);
    setEditDescription(todo.description);
    setError("");
  }

  function cancelEditing() {
    setEditingId(null);
    setEditTitle("");
    setEditDescription("");
  }

  function handleUpdate(
    event: React.FormEvent<HTMLFormElement>,
    id: string
  ) {
    event.preventDefault();
    setError("");

    startTransition(async () => {
      try {
        const updatedTodo = await updateTodo(
          id,
          editTitle,
          editDescription
        );

        setTodos((current) =>
          current.map((todo) =>
            todo._id === id ? updatedTodo : todo
          )
        );

        cancelEditing();
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Could not update todo."
        );
      }
    });
  }

  function handleToggle(id: string) {
    setError("");

    startTransition(async () => {
      try {
        const updatedTodo = await toggleTodo(id);

        setTodos((current) =>
          current.map((todo) =>
            todo._id === id ? updatedTodo : todo
          )
        );
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Could not update status."
        );
      }
    });
  }

  function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    setError("");

    startTransition(async () => {
      try {
        await deleteTodo(id);

        setTodos((current) =>
          current.filter((todo) => todo._id !== id)
        );
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Could not delete todo."
        );
      }
    });
  }

  return (
    <main className="min-h-screen bg-[#f6f7fb] text-slate-900">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:py-12">

        {/* Header */}
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 font-bold text-white">
                T
              </div>
              <span className="text-xl font-bold tracking-tight">
                TodoPro
              </span>
            </div>
            <p className="text-sm text-slate-500">
              Organize your day. Focus on what matters.
            </p>
          </div>

          <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
            Your personal workspace
          </div>
        </header>

        {/* Welcome */}
        <section className="mb-8">
          <p className="mb-2 text-sm font-semibold text-indigo-600">
            YOUR TASK DASHBOARD
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Stay productive.
          </h1>
          <p className="mt-2 text-slate-500">
            Every small step takes you closer to your goals.
          </p>
        </section>

        {/* Statistics */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard label="Total tasks" value={todos.length} color="indigo" />
          <StatCard label="In progress" value={activeCount} color="amber" />
          <StatCard label="Completed" value={completedCount} color="green" />
        </section>

        {/* Progress */}
        <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Your progress</h2>
              <p className="mt-1 text-sm text-slate-500">
                Keep going. You are doing great!
              </p>
            </div>
            <span className="text-xl font-bold text-indigo-600">
              {progress}%
            </span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </section>

        {/* Task section */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold">My tasks</h2>
              <p className="mt-1 text-sm text-slate-500">
                Manage everything you need to do.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowForm((current) => !current);
                setError("");
              }}
              className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700"
            >
              {showForm ? "− Close form" : "+ New task"}
            </button>
          </div>

          {/* Error */}
          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          {/* Create form */}
          {showForm && (
            <form
              onSubmit={handleCreate}
              className="mb-7 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5"
            >
              <h3 className="mb-4 font-semibold">Create a new task</h3>

              <div className="space-y-4">
                <input
                  type="text"
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="What needs to be done?"
                  maxLength={120}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />

                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  placeholder="Add a description (optional)"
                  maxLength={500}
                  rows={3}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />

                <div className="flex flex-wrap justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setTitle("");
                      setDescription("");
                      setError("");
                    }}
                    className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isPending || !title.trim()}
                    className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isPending ? "Saving..." : "Create task"}
                  </button>
                </div>
              </div>
            </form>
          )}

          {/* Search and filters */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search your tasks..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-500 sm:max-w-xs"
            />

            <div className="flex flex-wrap gap-2">
              {(["all", "active", "completed"] as TodoFilter[]).map(
                (item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium capitalize transition ${
                      filter === item
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Todo list */}
          <div className="space-y-3">
            {filteredTodos.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 py-14 text-center">
                <div className="mb-3 text-4xl">📝</div>
                <h3 className="font-semibold">No tasks found</h3>
                <p className="mt-1 text-sm text-slate-500">
                  {search
                    ? "Try another search term."
                    : "Create your first task to get started."}
                </p>
              </div>
            ) : (
              filteredTodos.map((todo) => (
                <article
                  key={todo._id}
                  className="rounded-xl border border-slate-200 p-4 transition hover:border-indigo-200 hover:shadow-sm"
                >
                  {editingId === todo._id ? (
                    <form
                      onSubmit={(event) => handleUpdate(event, todo._id)}
                      className="space-y-3"
                    >
                      <input
                        value={editTitle}
                        onChange={(event) => setEditTitle(event.target.value)}
                        maxLength={120}
                        required
                        className="w-full rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-indigo-500"
                      />

                      <textarea
                        value={editDescription}
                        onChange={(event) =>
                          setEditDescription(event.target.value)
                        }
                        maxLength={500}
                        rows={2}
                        className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2 outline-none focus:border-indigo-500"
                      />

                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={cancelEditing}
                          className="rounded-lg border px-4 py-2 text-sm"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={isPending || !editTitle.trim()}
                          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                        >
                          {isPending ? "Saving..." : "Save changes"}
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => handleToggle(todo._id)}
                        disabled={isPending}
                        aria-label={
                          todo.completed
                            ? "Mark as active"
                            : "Mark as completed"
                        }
                        className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
                          todo.completed
                            ? "border-green-500 bg-green-500 text-white"
                            : "border-slate-300 hover:border-indigo-500"
                        }`}
                      >
                        {todo.completed ? "✓" : ""}
                      </button>

                      <div className="min-w-0 flex-1">
                        <h3
                          className={`break-words font-semibold ${
                            todo.completed
                              ? "text-slate-400 line-through"
                              : "text-slate-800"
                          }`}
                        >
                          {todo.title}
                        </h3>

                        {todo.description && (
                          <p className="mt-1 whitespace-pre-wrap break-words text-sm text-slate-500">
                            {todo.description}
                          </p>
                        )}

                        <p className="mt-3 text-xs text-slate-400">
                          {todo.completed ? "Completed" : "Active"} ·{" "}
                          {new Date(todo.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => startEditing(todo)}
                          aria-label="Edit task"
                          className="rounded-lg px-3 py-2 text-sm text-indigo-600 hover:bg-indigo-50"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDelete(todo._id)}
                          aria-label="Delete task"
                          className="rounded-lg px-3 py-2 text-sm text-red-500 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              ))
            )}
          </div>

          <div className="mt-6 border-t border-slate-100 pt-4 text-sm text-slate-500">
            Showing {filteredTodos.length} of {todos.length} tasks
          </div>
        </section>

        <footer className="py-8 text-center text-xs text-slate-400">
          TodoPro · Stay focused and make every day count.
        </footer>
      </div>
    </main>
  );
}

function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: "indigo" | "amber" | "green";
}) {
  const colors = {
    indigo: "bg-indigo-50 text-indigo-600",
    amber: "bg-amber-50 text-amber-600",
    green: "bg-green-50 text-green-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className={`rounded-lg px-3 py-1 text-xs font-semibold ${colors[color]}`}>
          {label === "Total tasks"
            ? "TOTAL"
            : label === "In progress"
              ? "ACTIVE"
              : "DONE"}
        </span>
      </div>
      <p className="text-3xl font-bold tracking-tight">{value}</p>
    </div>
  );
}
