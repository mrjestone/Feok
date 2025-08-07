
import { NextResponse } from 'next/server';
import Order from '@/app/models/Order';
import dbConnect from '@/app/lib/db';

export async function GET(req, { params }) {
  await dbConnect();

  try {
    const { id } = params; // Extract order ID from URL params
    const order = await Order.findById(id).populate('userId').populate('meals.mealId'); // Populate referenced fields

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json(order, { status: 200 });
  } catch (error) {
    console.error("Error fetching order:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}