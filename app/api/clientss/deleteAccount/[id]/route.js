import { NextResponse } from "next/server";
import { User } from "@/app/models/User";
import dbConnect from "@/app/lib/db";

// Connect to the database
await dbConnect();

// Handle DELETE request for deleting a user (client)
export async function DELETE(req, { params }) {
  const { id } = params; // Extract the user ID from the route parameters

  try {
    // Find the user by ID and delete them
    const deletedUser = await User.findByIdAndDelete(id);

    // If the user is not found, return a 404 error
    if (!deletedUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Return success message and the deleted user
    return NextResponse.json({
      success: "User deleted successfully",
      user: deletedUser,
    });
  } catch (error) {
    // Handle server errors
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}