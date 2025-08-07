import { NextResponse } from 'next/server';
import Order from '@/app/models/Order';
import dbConnect from '@/app/lib/db';

export async function PATCH(req, { params }) {
  await dbConnect();

  try {
    const { id } = params; // Extract order ID from URL params
    const updateData = await req.json(); // Extract updated data from request body

    // Update the order with the given ID
    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true, // Return the updated document
        runValidators: true, // Validate the update data against the schema
      }
    ).populate('userId').populate('meals.mealId'); // Populate referenced fields

    if (!updatedOrder) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json(updatedOrder, { status: 200 });
  } catch (error) {
    console.error("Error updating order:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}