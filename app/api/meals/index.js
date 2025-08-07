import { NextResponse } from "next/server";
import Meal from "@/app/models/Meal";
import dbConnect from "@/app/lib/db";

export async function GET() {
  await dbConnect();
  try {
    const meals = await Meal.find({});
    return NextResponse.json({ meals });
  } catch (error) {
    console.error("Error fetching meals:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
