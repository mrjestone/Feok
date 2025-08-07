// app/api/orders/[id]/complete/route.js
import dbConnect from '@/app/lib/db';
import Order from '@/app/models/Order';

export async function PATCH(request, { params }) {
  try {
    await dbConnect();

    const { id } = params;
    
    // Update order status to completed
    const result = await Order.updateOne(
      { _id: id },
      { $set: { status: 'completed' } }
    );

    if (result.matchedCount === 0) {
      return Response.json({ error: 'Order not found' }, { status: 404 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error('Error completing order:', error);
    return Response.json({ error: 'Failed to complete order' }, { status: 500 });
  }
}