import { NextResponse } from "next/server";
import Meal from "@/app/models/Meal";
import dbConnect from "@/app/lib/db";

await dbConnect();

export async function GET(req, { params }) {
  const { id } = params;

  try {
    const meal = await Meal.findById(id);

    if (!meal) {
      return NextResponse.json({ error: "Meal not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, meal });
  } catch (error) {
    console.error("Order creation error:", error); // Log the full error
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}