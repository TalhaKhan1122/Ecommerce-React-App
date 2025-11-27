import mongoose, { Schema, Document, Model } from "mongoose";

interface CartItem {
  _id?:string;
  name: string;
  image: string;
  size: string;
  color: string;
  quantity: number;
  price: number;
}

export interface CartItems extends Document {
  userId: mongoose.Types.ObjectId;
  items: CartItem[];
}

const CartItemSchema = new Schema<CartItem>({
  name: { type: String, required: true },
  image: { type: String, required: true },
  size: { type: String, required: true },
  color: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
});

const CartSchema: Schema<CartItems> = new Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "user",
    required: true,
    unique: true,
  },
  items: {
    type: [CartItemSchema],
    required: true,
  },
});

const Cart: Model<CartItems> = mongoose.model<CartItems>("Cart", CartSchema);
export default Cart;
