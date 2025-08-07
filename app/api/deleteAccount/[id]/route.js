import { NextResponse } from "next/server";
import { User } from "@/app/models/User";
import dbConnect from "@/app/lib/db";

await dbConnect();

export async function DELETE(req, { params }) {
  const { id } = params;

  try {
    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    return NextResponse.json({ success: "User deleted" });
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}