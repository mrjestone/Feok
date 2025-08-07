// app/api/orders/route.js
import Order from '@/app/models/Order';
import Meal from '@/app/models/Meal';
import dbConnect from '@/app/lib/db';

export async function GET(request) {
  try {
    await dbConnect();

    // Get query parameters
    const { searchQuery = '', category = 'All' } = Object.fromEntries(new URL(request.url).searchParams);

    // Build query filter
    let filter = {};
    
    if (searchQuery) {
      filter = {
        $or: [
          { regPaymentPhoneName: { $regex: searchQuery, $options: 'i' } },
          { recipientPhone: { $regex: searchQuery, $options: 'i' } }
        ]
      };
    }

    if (category === 'Approved') {
      filter.status = 'approved';
    } else if (category === 'Declined') {
      filter.status = 'declined';
    } else if (category === 'Completed') {
      filter.status = 'completed';
    }

    // Get orders with meal details
    const orders = await Order.find(filter)
      .populate('meals.mealId', 'name price imageUrl') // Populate meal details
      .sort({ createdAt: -1 })
      .lean();

    // Transform orders to include meal details
    const transformedOrders = orders.map(order => {
      return {
        ...order,
        meals: order.meals.map(meal => ({
          ...meal,
          name: meal.mealId.name,
          price: meal.mealId.price,
          image: meal.mealId.imageUrl
        }))
      };
    });

    return Response.json(transformedOrders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return Response.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}