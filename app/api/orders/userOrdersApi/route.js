import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { NextResponse } from "next/server";
import Order from "@/app/models/Order";
import dbConnect from "@/app/lib/db";

// GET orders for the authenticated user with optional filtering
export async function GET(req) {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();

  // Parse query parameters from the URL
  const { searchParams } = new URL(req.url);
  const searchQuery = searchParams.get("search") || "";
  const selectedDate = searchParams.get("date");
  const selectedFilter = searchParams.get("filter") || "Overall";

  // Build the query object ensuring we only retrieve orders for the current user
  let query = { userId: user.id };

  // If a search query is provided, add a regex search on specific fields
  if (searchQuery) {
    query.$or = [
      { deliveryAddress: { $regex: searchQuery, $options: "i" } },
      { regPaymentPhoneName: { $regex: searchQuery, $options: "i" } },
      // Add additional fields here if needed
    ];
  }

  // If a specific date is provided, filter orders created on that date (using the createdAt field)
  if (selectedDate) {
    const date = new Date(selectedDate);
    const nextDate = new Date(date);
    nextDate.setDate(date.getDate() + 1);
    query.createdAt = { $gte: date, $lt: nextDate };
  } else if (selectedFilter && selectedFilter !== "Overall") {
    // Apply filtering based on relative date ranges
    let days;
    if (selectedFilter === "Latest") {
      days = 1;
    } else if (selectedFilter === "Last Week") {
      days = 7;
    } else if (selectedFilter === "Last Month") {
      days = 30;
    } else if (selectedFilter === "Last Year") {
      days = 365;
    }
    if (days) {
      const now = new Date();
      const pastDate = new Date();
      pastDate.setDate(now.getDate() - days);
      query.createdAt = { $gte: pastDate };
    }
  }

  try {
    const orders = await Order.find(query).sort({ createdAt: -1 });
    return NextResponse.json(orders, { status: 200 });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE an order (by orderId) for the authenticated user
export async function DELETE(req) {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();

  try {
    const { orderId } = await req.json();

    if (!orderId) {
      return NextResponse.json({ error: "Order id is required" }, { status: 400 });
    }

    // Delete the order only if it belongs to the authenticated user
    const deletedOrder = await Order.findOneAndDelete({ _id: orderId, userId: user.id });

    if (!deletedOrder) {
      return NextResponse.json({ error: "Order not found or not authorized" }, { status: 404 });
    }

    return NextResponse.json({ message: "Order deleted successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error deleting order:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
