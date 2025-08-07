import { NextResponse } from "next/server";
import Meal from "@/app/models/Meal";
import dbConnect from "@/app/lib/db";

await dbConnect();

export async function POST(req) {
  try {
    const { name, description, price, category, imageUrl } = await req.json();

    // Create a new meal document in MongoDB
    const newMeal = new Meal({ name, description, price, category, imageUrl });
    await newMeal.save();

    return NextResponse.json({ success: "Meal created", meal: newMeal });
  } catch (error) {
    console.error("Error creating meal:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
