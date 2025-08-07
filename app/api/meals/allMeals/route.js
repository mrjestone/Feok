import { NextResponse } from "next/server";
import Meal from "@/app/models/Meal";
import dbConnect from "@/app/lib/db";

await dbConnect();

export async function GET() {
  try {
    const meals = await Meal.find({});
    return NextResponse.json({ success: true, meals });
  } catch (error) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}