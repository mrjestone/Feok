import { NextResponse } from "next/server";
import Meal from "@/app/models/Meal";
import dbConnect from "@/app/lib/db";

await dbConnect();

export async function PATCH(req, { params }) {
  const { id } = params;

  try {
    const updateData = await req.json();

    // Update the meal
    const updatedMeal = await Meal.findByIdAndUpdate(id, updateData, {
      new: true, // Return the updated document
    });

    if (!updatedMeal) {
      return NextResponse.json({ error: "Meal not found" }, { status: 404 });
    }

    return NextResponse.json({ success: "Meal updated", meal: updatedMeal });
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}