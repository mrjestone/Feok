import { NextResponse } from 'next/server';
import Order from '@/app/models/Order';
import dbConnect from '@/app/lib/db';

export async function PATCH() {
  await dbConnect();

  try {
    const result = await Order.updateMany(
      { status: 'approved' }, // Filter
      { status: 'pending' }   // Update
    );

    if (result.modifiedCount === 0) {
      return NextResponse.json({ message: "No orders were updated" }, { status: 200 });
    }

    return NextResponse.json({ message: `${result.modifiedCount} orders updated to pending` }, { status: 200 });
  } catch (error) {
    console.error("Error updating orders to pending:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}