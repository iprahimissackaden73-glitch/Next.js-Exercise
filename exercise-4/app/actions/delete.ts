
"use server";

import mongoose from "mongoose";
import { connectDB } from "@/app/lib/db";
import { Todo } from "@/app/lib/todo";

export async function deleteTodo(id: string) {
  if (!mongoose.isValidObjectId(id)) {
    throw new Error("Invalid Todo ID");
  }

  await connectDB();

  const todo = await Todo.findByIdAndDelete(id);

  if (!todo) {
    throw new Error("Todo not found");
  }

  return {
    success: true,
    id: todo._id.toString(),
  };
}
