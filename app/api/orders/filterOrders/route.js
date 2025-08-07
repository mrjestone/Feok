import { NextResponse } from 'next/server';
import Order from '@/app/models/Order';
import dbConnect from '@/app/lib/db';

export async function GET(req) {
  await dbConnect();

  try {
    const { searchParams } = new URL(req.url);
    const mealId = searchParams.get('mealId'); // Filter by meal ID
    const category = searchParams.get('category'); // Filter by meal category
    const date = searchParams.get('date'); // Filter by specific date
    const month = searchParams.get('month'); // Filter by month (e.g., "2023-10")
    const week = searchParams.get('week'); // Filter by week (e.g., "2023-W42")
    const year = searchParams.get('year'); // Filter by year (e.g., "2023")
    const status = searchParams.get('status'); // Filter by status (e.g., "received", "approved", etc.)
    const allTime = searchParams.get('allTime'); // Fetch all orders (true/false)

    // Build the filter object based on query parameters
    const filter = {};

    if (mealId) {
      filter['meals.mealId'] = mealId;
    }

    if (category) {
      filter['meals.mealId.category'] = category; // Assuming meals have a category field
    }

    if (date) {
      const startOfDay = new Date(date);
      startOfDay.setHours(0, 0, 0, 0);
      const endOfDay = new Date(date);
      endOfDay.setHours(23, 59, 59, 999);
      filter.createdAt = { $gte: startOfDay, $lte: endOfDay };
    }

    if (month) {
      const [year, monthNum] = month.split('-');
      const startOfMonth = new Date(year, monthNum - 1, 1);
      const endOfMonth = new Date(year, monthNum, 0, 23, 59, 59, 999);
      filter.createdAt = { $gte: startOfMonth, $lte: endOfMonth };
    }

    if (week) {
      const [year, weekNum] = week.split('-W');
      const startOfWeek = new Date(year, 0, 1 + (weekNum - 1) * 7);
      const endOfWeek = new Date(year, 0, 1 + (weekNum - 1) * 7 + 6, 23, 59, 59, 999);
      filter.createdAt = { $gte: startOfWeek, $lte: endOfWeek };
    }

    if (year) {
      const startOfYear = new Date(year, 0, 1);
      const endOfYear = new Date(year, 11, 31, 23, 59, 59, 999);
      filter.createdAt = { $gte: startOfYear, $lte: endOfYear };
    }

    if (status) {
      filter.status = status;
    }

    // Fetch orders based on the filter
    const orders = await Order.find(filter)
      .populate('userId')
      .populate('meals.mealId');

    return NextResponse.json(orders, { status: 200 });
  } catch (error) {
    console.error("Error filtering orders:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}