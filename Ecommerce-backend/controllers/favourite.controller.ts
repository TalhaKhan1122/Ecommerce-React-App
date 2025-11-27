import { Request, Response } from "express";
import Favourite from "../models/favourite.model";
// Make sure this is the correct path

export const favouriteItem = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const userId = req.user?.userId;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: No userId found" });
    }

    const { name, image, price } = req.body;

    // Check if user already has a favourites list
    let userFavourite = await Favourite.findOne({ userId });

    if (!userFavourite) {
      // Create new favourite list
      userFavourite = await Favourite.create({
        userId,
        items: [{ name, image, price }],
      });

      return res.status(200).json({
        status: "success",
        data: userFavourite,
        message: "Favourite list created and item added",
      });
    }

    // Check if item already exists
    const alreadyExists = userFavourite.items.some(
      (item) =>
        item.name === name && item.image === image && item.price === price
    );

    if (alreadyExists) {
      return res.status(403).json({
        status: 403,
        message: "Item already exists in favourites",
      });
    }

    // Add new item to favourites
    userFavourite.items.push({ name, image, price });
    await userFavourite.save();

    return res.status(200).json({
      status: "success",
      data: userFavourite,
      message: "Item added to favourites",
    });
  } catch (error: any) {
    return res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

export const getFavouriteItems = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: No userId found" });
    }
    const favouriteItems = await Favourite.findOne({ userId });
    if (!favouriteItems) {
      return res.status(409).json({
        status: "failed",
        message: "user does not have any favourite items",
      });
    }
    return res.status(200).json({
      status: "success",
      data: favouriteItems,
      message: "get items successfully",
    });
  } catch (e: any) {
    return res.status(500).json({
      status: "error",
      message: e.message,
    });
  }
};

export const removeFavourite = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const userId = req.user?.userId;
    const { id } = req.params;
    console.log("id is:", id);

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized: No userId found" });
    }
    const findUser = await Favourite.findOne({ userId });
    if (!findUser) {
      return res.status(409).json({
        status: "failed",
        message: "user does not have any favourite items",
      });
    }
    findUser.items = findUser.items.filter(
      (item) => item._id.toString() !== id.toString()
    );
    await findUser.save();
    return res.status(200).json({
      status: "success",
      data: findUser,
      message: "get items successfully",
    });
  } catch (e: any) {
    return res.status(500).json({
      status: "error",
      message: e.message,
    });
  }
};
