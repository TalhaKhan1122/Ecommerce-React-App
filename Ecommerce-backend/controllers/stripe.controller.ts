import dotenv from "dotenv";
import path from "path";
import { Request, Response } from "express";

dotenv.config({
  path: path.resolve(__dirname, `../env/env.${process.env.ENVIRONMENT}`),
});

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const userId = req.user?.userId;
    const { items } = req.body;
   

    const line_items = items.map((item) => ({
      price_data: {
        currency: "pkr",
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: "http://localhost:5173/cart",
      cancel_url: "http://localhost:5173/cart",
      metadata: {
        userId,
        cart: JSON.stringify(items),
      },
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error("Stripe Checkout Error:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
