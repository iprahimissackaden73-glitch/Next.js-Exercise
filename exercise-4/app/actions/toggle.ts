
"use server";

import mongoose from "mongoose";
import { connectDB } from "@/app/lib/db";
import { Todo } from "@/app/lib/todo";

export async function toggleTodo(id: string) {
  if (!mongoose.isValidObjectId(id)) {
    throw new Error("Invalid Todo ID");
  }

  await connectDB();

  const todo = await Todo.findById(id);

  if (!todo) {
    throw new Error("Todo not found");
  }

  todo.completed = !todo.completed;

  await todo.save();

  return {
    _id: todo._id.toString(),
    title: todo.title,
    description: todo.description,
    completed: todo.completed,
    createdAt: todo.createdAt.toISOString(),
    updatedAt: todo.updatedAt.toISOString(),
  };
}
