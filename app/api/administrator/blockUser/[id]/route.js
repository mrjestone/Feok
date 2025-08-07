import { NextResponse } from "next/server";
import { User } from "@/app/models/User";
import dbConnect from "@/app/lib/db";

await dbConnect();

export async function PATCH(req, { params }) {
  const { id } = params;

  try {
    // Find the user by ID
    const user = await User.findById(id);

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Toggle the isBlocked field
    user.isBlocked = !user.isBlocked;
    await user.save();

    return NextResponse.json({
      success: `User ${user.isBlocked ? "blocked" : "unblocked"}`,
      user,
    });
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}