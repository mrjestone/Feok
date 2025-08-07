// app/api/auth/syncUser/route.js
import { NextResponse } from "next/server";
import { User } from "@/app/models/User";
import dbConnect from "@/app/lib/db";

export async function POST(req) {
  await dbConnect();

  try {
    const { kindeId, email, fullName } = await req.json();

    if (!kindeId || !email) {
      return NextResponse.json(
        { error: "Kinde ID and Email are required" },
        { status: 400 }
      );
    }

    // Check if user exists
    let user = await User.findOne({ kindeId });

    if (user) {
      // Update existing user
      user.email = email;
      user.fullName = fullName || user.fullName; // Update fullName if provided
      user.role = user.role || "client"; // to prevent overwriting existing values
      await user.save();
    } else {
      // Create new user
      user = await User.create({
        kindeId,
        email,
        fullName,
      });
    }

    return NextResponse.json(
      { message: "User synchronized successfully", user },
      { status: 200 }
    );
  } catch (error) {
    console.error("User synchronization error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
