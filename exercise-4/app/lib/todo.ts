
import mongoose, { Schema, type Model } from "mongoose";
import { connectDB } from "@/app/lib/db";

export interface TodoDocument {
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const todoSchema = new Schema<TodoDocument>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [120, "Title cannot exceed 120 characters"],
    },
    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export const Todo: Model<TodoDocument> =
  (mongoose.models.Todo as Model<TodoDocument>) ||
  mongoose.model<TodoDocument>("Todo", todoSchema);

export async function getTodos() {
  await connectDB();

  const todos = await Todo.find()
    .sort({ createdAt: -1 })
    .lean();

  return todos.map((todo) => ({
    _id: todo._id.toString(),
    title: todo.title,
    description: todo.description,
    completed: todo.completed,
    createdAt: todo.createdAt.toISOString(),
    updatedAt: todo.updatedAt.toISOString(),
  }));
}

export async function createTodo(title: string, description = "") {
  await connectDB();

  const todo = await Todo.create({
    title,
    description,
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
