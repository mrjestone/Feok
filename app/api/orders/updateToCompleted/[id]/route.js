import { NextResponse } from 'next/server';
import Order from '@/app/models/Order';
import dbConnect from '@/app/lib/db';

export async function PATCH(req, { params }) {
  await dbConnect();

  try {
    const { id } = params;

    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      { status: 'completed' },
      { new: true, runValidators: true }
    ).populate('userId').populate('meals.mealId');

    if (!updatedOrder) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json(updatedOrder, { status: 200 });
  } catch (error) {
    console.error("Error completing order:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}