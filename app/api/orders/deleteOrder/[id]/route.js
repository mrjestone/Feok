import { NextResponse } from 'next/server';
import Order from '@/app/models/Order';
import dbConnect from '@/app/lib/db';

export async function DELETE(req, { params }) {
  await dbConnect();

  try {
    const { id } = params; // Extract order ID from URL params
    const deletedOrder = await Order.findByIdAndDelete(id);

    if (!deletedOrder) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Order deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error deleting order:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}