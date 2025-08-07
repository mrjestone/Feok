import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { NextResponse } from "next/server";
import Order from "@/app/models/Order";
import dbConnect from "@/app/lib/db";

export async function POST(req) {
  const { getUser } = getKindeServerSession();
  const user = await getUser();
  
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();

  try {
    const {
      meals,
      container,
      deliveryAddress,
      deliveryTime,
      recipientPhone,
      paymentPhone,
      regPaymentPhoneName,
      totalPrice,
      status,
    } = await req.json();

    // Ensure each meal has name and price properties
    const processedMeals = meals.map(meal => ({
      ...meal,
      name: meal.name || "", // Add default if not provided
      price: meal.price || 0
    }));

    const newOrder = new Order({
      userId: user.id,
      meals: processedMeals,
      container,
      deliveryAddress,
      deliveryTime,
      recipientPhone,
      paymentPhone,
      regPaymentPhoneName,
      totalPrice,
      status,
    });

    await newOrder.save();
    return NextResponse.json(newOrder, { status: 201 });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}