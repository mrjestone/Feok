// app/api/orders/route.js
import Order from '@/app/models/Order';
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

    // Get orders
    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .lean();

   // app/api/orders/route.js
const transformedOrders = orders.map(order => ({
  _id: order._id.toString(),
  username: order.regPaymentPhoneName,
  fullName: order.regPaymentPhoneName,
  phoneNumber: order.recipientPhone,
  recipientPhone: order.recipientPhone, 
  cost: `Tsh ${order.totalPrice}`,
  isReceived: order.status === 'received', 
  isApproved: order.status === 'approved',
  isCompleted: order.status === 'completed',
  isDeclined: order.status === 'declined', 
}));
    return Response.json(transformedOrders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return Response.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}