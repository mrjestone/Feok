import { NextResponse } from "next/server";
import Meal from "@/app/models/Meal";
import dbConnect from "@/app/lib/db";

await dbConnect();

export async function DELETE(req, { params }) {
  const { id } = params;

  try {
    const deletedMeal = await Meal.findByIdAndDelete(id);

    if (!deletedMeal) {
      return NextResponse.json({ error: "Meal not found" }, { status: 404 });
    }

    return NextResponse.json({ success: "Meal deleted", meal: deletedMeal });
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}