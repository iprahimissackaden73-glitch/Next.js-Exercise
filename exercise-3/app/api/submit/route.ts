import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  console.log("User email:", body.email);

  return NextResponse.json({
    message: "Success",
  });
}