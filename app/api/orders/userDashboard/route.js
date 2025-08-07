import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { NextResponse } from "next/server";
import Order from "@/app/models/Order";
import dbConnect from "@/app/lib/db";

export async function GET(req) {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();

  try {
    const orders = await Order.find({ userId: user.id }).sort({ createdAt: -1 });

    const totalOrders = orders.length;
    const totalSpendings = orders.reduce((sum, order) => sum + order.totalPrice, 0);

    return NextResponse.json({ totalOrders, totalSpendings }, { status: 200 });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}