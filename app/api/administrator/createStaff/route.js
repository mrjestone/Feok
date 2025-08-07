import { NextResponse } from "next/server";
import { User } from "@/app/models/User";
import dbConnect from "@/app/lib/db";

// Handle POST request for user signup with role
export async function POST(req) {
  await dbConnect();

  const { firstName, lastName, email, phone, password, confirmPassword, role } =
    await req.json();

  // Validate role input
  const validRoles = ["admin", "client", "driver", "supplier", "cook"];
  if (!validRoles.includes(role)) {
    return NextResponse.json({ error: "Invalid role specified" }, { status: 400 });
  }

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

    // Get the correct discriminator model
    const RoleModel = User.discriminators[role];

    if (!RoleModel) {
      return NextResponse.json({ error: `Role '${role}' is not properly configured` }, { status: 500 });
    }

    // Create a new user using the discriminator model
    const newUser = new RoleModel({
      firstName,
      lastName,
      email,
      phone,
      password,
      role,
      ...(role === "client" && { orders: [], addresses: [] }),
      ...(role === "admin" && { session: { orderLimit: 0, isSessionActive: false, endDate: null } }),
      ...(role === "cook" && { mealsPrepared: 0, earnings: 0 }),
      ...(role === "driver" && { deliveries: [], earnings: 0 }),
      ...(role === "supplier" && { orders: [], ordersSupplied: 0, totalEarnings: 0 }),
    });

    await newUser.save();

    return NextResponse.json({ success: "User created", user: newUser });
  } catch (error) {
    return NextResponse.json({ error: "Server error", details: error.message }, { status: 500 });
  }
}
