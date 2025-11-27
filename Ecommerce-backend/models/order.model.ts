import mongoose, { Schema, Document, Model } from "mongoose";

interface CartItem {
  name: string;
  image: string;
  size: string;
  color: string;
  quantity: number;
  price: number;
  amount: number;
}

export interface OrderDocument extends Document {
  userId: mongoose.Types.ObjectId;
  transactionId: string;
  chargeId: string;
  amount: number;
  cartItems: CartItem[];
  createdAt: Date;
}

const CartItemSchema = new Schema<CartItem>({
  name: { type: String, required: true },
  image: { type: String, required: true },
  size: { type: String, required: true },
  color: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
});

const OrderSchema: Schema<OrderDocument> = new Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    transactionId: {
      type: String,
      required: true,
    },
    chargeId: {
      type: String,
      required: true,
    },
    cartItems: {
      type: [CartItemSchema],
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

const Order: Model<OrderDocument> = mongoose.model<OrderDocument>(
  "Order",
  OrderSchema
);
export default Order;
