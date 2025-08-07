import { NextResponse } from "next/server";
import { User } from "@/app/models/User";
import dbConnect from "@/app/lib/db";

await dbConnect();

export async function GET(req, { params }) {
  const { id } = params;

  try {
    const user = await User.findById(id).select("-password"); // Exclude password
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}