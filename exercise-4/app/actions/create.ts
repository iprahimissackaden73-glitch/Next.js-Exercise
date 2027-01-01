
"use server";

import { connectDB } from "@/app/lib/db";
import { Todo } from "@/app/lib/todo";

export async function createTodo(title: string, description = "") {
  const cleanTitle = title.trim();
  const cleanDescription = description.trim();

  if (!cleanTitle) {
    throw new Error("Todo title is required");
  }

  if (cleanTitle.length > 120) {
    throw new Error("Title cannot exceed 120 characters");
  }

  if (cleanDescription.length > 500) {
    throw new Error("Description cannot exceed 500 characters");
  }

  await connectDB();

  const todo = await Todo.create({
    title: cleanTitle,
    description: cleanDescription,
    completed: false,
  });

  return {
    _id: todo._id.toString(),
    title: todo.title,
    description: todo.description,
    completed: todo.completed,
    createdAt: todo.createdAt.toISOString(),
    updatedAt: todo.updatedAt.toISOString(),
  };
}
