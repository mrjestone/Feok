import { NextResponse } from "next/server";
import { User } from "@/app/models/User";
import dbConnect from "@/app/lib/db";

export async function POST(req) {
  await dbConnect();

  const { firstName, lastName, email, phone, password, confirmPassword } = await req.json();

  // Check if passwords match
  if (password !== confirmPassword) {
    return NextResponse.json({ error: "Passwords do not match" }, { status: 400 });
  }

  try {
    // Check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    // Use the "client" discriminator to create a client user
    const Client = User.discriminators.client;

    const newUser = new Client({
      firstName,
      lastName,
      email,
      phone,
      password,
      role: "client",
      orders: [], // Initialize orders array for the client
      addresses: [], // Initialize addresses array for the client
    });

    await newUser.save();

    return NextResponse.json({ success: "Client created", user: newUser });
  } catch (error) {
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}
