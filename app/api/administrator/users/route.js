import { NextResponse } from "next/server";
import { User } from "@/app/models/User";
import dbConnect from "@/app/lib/db";

await dbConnect();

export async function GET() {
  try {
    const users = await User.find({}).select("-password"); // Exclude passwords
    return NextResponse.json({ users });
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}