import { NextResponse } from "next/server";
import Order from "@/app/models/Order";
import dbConnect from "@/app/lib/db";

export async function GET(req) {
  await dbConnect();

  try {
    const orders = await Order.find({}).sort({ createdAt: -1 });

    const totalOrders = orders.length;
    const totalSales = orders.reduce((sum, order) => sum + order.totalPrice, 0);

    return NextResponse.json({ totalOrders, totalSales }, { status: 200 });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}