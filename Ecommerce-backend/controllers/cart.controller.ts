import { Request, Response } from "express";
import Cart from "../models/cart.model";

export const cartProduct = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    console.log("here");
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: No userId found" });
    }

    const { items } = req.body;
    const findCart = await Cart.findOne({ userId });
    if (findCart) {
      const getData = findCart.items.find(
        (item) =>
          item.name === items.name &&
          item.color === items.color &&
          item.size === items.size
      );

      if (getData) {
        getData.quantity += items.quantity;
      } else {
        findCart.items.push(items);
      }

      await findCart.save();

      return res.status(200).json({
        status: "success",
        data: findCart,
        message: "Cart updated successfully",
      });
    } else {
      const cartItems = await Cart.create({
        userId,
        items,
      });

      await cartItems.save();

      return res.status(200).json({
        status: "success",
        data: cartItems,
        message: "Cart created Successfully",
      });
    }
  } catch (e: any) {
    return res.status(500).json({
      status: "error hhhhh",
      error: e.message,
    });
  }
};

export const getCartItems = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const userId = req.user?.userId;
    const findUserCart = await Cart.find({ userId });
    findUserCart
      ? res.status(200).json({
          status: "error",
          data: findUserCart[0].items,
        })
      : res.status(404).json({
          status: "Fail to get cart Data",
          data: findUserCart[0].items,
        });
  } catch (e: any) {
    return res.status(500).json({
      status: "error",
      error: e.message,
    });
  }
};
export const removeItemCart = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const userId = req.user?.userId;
    const id = req.params.id;

    console.log("userID", userId, "id", id);

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: No userId found" });
    }

    const userCart = await Cart.findOne({ userId });

    if (!userCart) {
      return res.status(404).json({ message: "Cart not found for this user" });
    }

    userCart.items = userCart.items.filter(
      (item: any) => item._id.toString() !== id.toString()
    );
    await userCart.save();

    return res.status(200).json({
      status: "Item removed from cart successfully",
      data: userCart,
    });
  } catch (e: any) {
    return res.status(500).json({
      status: "error",
      error: e.message,
    });
  }
};
export const updateCartItem = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const userId = req.user?.userId;
    const { id } = req.params;
    const { quantity } = req.body;
    console.log("id", id, "quantity", quantity);
    const findCart = await Cart.findOne({ userId });
    const cartFinded = findCart.items.find(
      (item) => item._id.toString() === id.toString()
    );
    cartFinded.quantity = quantity;
    await findCart.save();
    return res.status(200).json({
      status: "success",
      data: findCart,
      message: "Item quantity updated",
    });
  } catch (e: any) {
    return res.status(500).json({
      status: "error",
      error: e.message,
    });
  }
};
