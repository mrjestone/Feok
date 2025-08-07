// app/api/orders/[id]/disapprove/route.js
import Order from '@/app/models/Order';
import dbConnect from '@/app/lib/db';
export async function PATCH(request, { params }) {
  try {
    await dbConnect();

    const { id } = await params;
    
    // Update order status to received
    const result = await Order.updateOne(
      { _id: id },
      { $set: { status: 'received' } }
    );

    if (result.matchedCount === 0) {
      return Response.json({ error: 'Order not found' }, { status: 404 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error('Error disapproving order:', error);
    return Response.json({ error: 'Failed to disapprove order' }, { status: 500 });
  }
}