// app/api/orders/[id]/decline/route.js
import Order from '@/app/models/Order';
import dbConnect from '@/app/lib/db';
export async function PATCH(request, { params }) {
  try {
    await dbConnect();

    const { id } = await params;
    
    // Update order status to declined
    const result = await Order.updateOne(
      { _id: id },
      { $set: { status: 'declined' } }
    );

    if (result.matchedCount === 0) {
      return Response.json({ error: 'Order not found' }, { status: 404 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error('Error declining order:', error);
    return Response.json({ error: 'Failed to decline order' }, { status: 500 });
  }
}