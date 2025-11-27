import { Request, Response } from "express";
import Stripe from "stripe";
import dotenv from "dotenv";
import path from "path";
import Cart from "../models/cart.model";
import Order from "../models/order.model";

dotenv.config({
  path: path.resolve(__dirname, `../env/env.${process.env.ENVIRONMENT}`),
});

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export const stripeWebhookHandler = async (
  req: Request,
  res: Response
): Promise<any> => {
  const sig = req.headers["stripe-signature"] as string;
  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err: any) {
    console.error("Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const userId = session.metadata?.userId;

    try {
      const deletedCart = await Cart.findOneAndDelete({ userId });
      if (!deletedCart) {
        console.warn("No cart found to delete for user:", userId);
        return res.status(404).json({ error: "Cart not found" });
      }

      const amount = (session.amount_total || 0) / 100;

      const newOrder = new Order({
        userId: deletedCart.userId,
        transactionId: session.id,
        chargeId: session.payment_intent as string,
        amount,
        cartItems: deletedCart.items,
      });

      await newOrder.save();
    } catch (dbErr) {
      console.error(" DB operation failed:", dbErr);
    }
  }

  res.json({ received: true });
};
