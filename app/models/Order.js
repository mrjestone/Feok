import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  userId: {
    type: String, // Changed from mongoose.Schema.Types.ObjectId
    required: true,
  },
  meals: [
    {
      mealId: { type: mongoose.Schema.Types.ObjectId, ref: "Meal" },
      quantity: { type: Number, required: true },
      name: { type: String, required: true }, 
      price: { type: Number, required: true }, 
    },
  ],
  container: {
    hasContainer: { type: Boolean, default: false },
    details: {
      name: { type: String },
      price: { type: Number },
    },
  },
  deliveryAddress: { type: String, required: true },
  deliveryTime: { type: String, required: true },
  recipientPhone: { type: String, required: true },
  paymentPhone: { type: String, required: true },
  regPaymentPhoneName: { type: String, required: true },
  totalPrice: { type: Number, required: true },
  status: {
    type: String,
    enum: ["received", "approved", "declined", "pending", "completed"],
    default: "received",
  },
  createdAt: { type: Date, default: Date.now },
});

delete mongoose.models.Order; // Ensure no duplicate model issues
const Order = mongoose.model("Order", orderSchema);

export default Order;