import mongoose from 'mongoose';

const mealSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  imageUrl: { type: String, required: true }, // Cloudinary URL
  createdAt: { type: Date, default: Date.now },
});

const Meal = mongoose.models.Meal || mongoose.model('Meal', mealSchema);

export default Meal;
