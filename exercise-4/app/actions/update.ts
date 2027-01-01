
"use server";

import mongoose from "mongoose";
import { connectDB } from "@/app/lib/db";
import { Todo } from "@/app/lib/todo";

export async function updateTodo(
  id: string,
  title: string,
  description = ""
) {
  if (!mongoose.isValidObjectId(id)) {
    throw new Error("Invalid Todo ID");
  }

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

  const todo = await Todo.findByIdAndUpdate(
    id,
    {
      title: cleanTitle,
      description: cleanDescription,
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!todo) {
    throw new Error("Todo not found");
  }

  return {
    _id: todo._id.toString(),
    title: todo.title,
    description: todo.description,
    completed: todo.completed,
    createdAt: todo.createdAt.toISOString(),
    updatedAt: todo.updatedAt.toISOString(),
  };
}
