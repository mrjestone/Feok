import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    kindeId: {
      type: String,
      required: true,
      unique: true,
    },
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    role: { type: String, enum: ["client", "admin", "cook", "driver", "supplier"], default: "client" },
  },
  { timestamps: true }
);

// Base User Model
const User = mongoose.models.User || mongoose.model("User", UserSchema);

// Discriminators
if (!User.discriminators?.client) {
  const ClientSchema = new mongoose.Schema({
    isBlocked: { type: Boolean, default: false },
    addresses: [
      {
        block: String,
        room: String,
        side: String,
        floor: String,
      },
    ],
    orders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }],
  });
  User.discriminator("client", ClientSchema);
}

if (!User.discriminators?.admin) {
  const AdminSchema = new mongoose.Schema({
    session: {
      orderLimit: { type: Number },
      isSessionActive: { type: Boolean },
      endDate: Date,
    },
  });
  User.discriminator("admin", AdminSchema);
}

if (!User.discriminators?.cook) {
  const CookSchema = new mongoose.Schema({
    mealsPrepared: { type: Number },
    earnings: { type: Number },
  });
  User.discriminator("cook", CookSchema);
}

if (!User.discriminators?.driver) {
  const DriverSchema = new mongoose.Schema({
    deliveries: [{ type: mongoose.Schema.Types.ObjectId, ref: "Delivery" }],
    earnings: { type: Number },
  });
  User.discriminator("driver", DriverSchema);
}

if (!User.discriminators?.supplier) {
  const SupplierSchema = new mongoose.Schema({
    orders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }],
    deliveryInfo: {
      recipientPhone: String,
      deliveryTime: Date,
      address: String,
    },
    ordersSupplied: { type: Number, default: 0 },
    totalEarnings: { type: Number, default: 0 },
  });
  User.discriminator("supplier", SupplierSchema);
}

export { User };