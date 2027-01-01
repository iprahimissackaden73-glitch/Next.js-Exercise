
import { Suspense } from "react";
import { connection } from "next/server";
import { getTodos } from "@/app/lib/todo";
import TodoApp from "@/app/components/TodoApp";

async function TodoContent() {
  await connection();

  const todos = await getTodos();

  return <TodoApp initialTodos={todos} />;
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-gray-500">Loading your tasks...</p>
        </div>
      }
    >
      <TodoContent />
    </Suspense>
  );
}
