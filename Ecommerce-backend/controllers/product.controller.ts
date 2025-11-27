import { Request, Response } from "express";
import Product from "../models/product.model";
import Cart from "../models/cart.model";

export const ecommerceData = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const data = req.body;
    const createDbData = await Product.create(data);

    return res.status(200).json({
      status: "200",
      message: "Data created successfully",
      data: createDbData,
    });
  } catch (error: unknown) {
    // Better to use unknown than any
    if (error instanceof Error) {
      return res.status(400).json({
        status: "400",
        message: "Error while creating data",
        error: error.message, // Only send the error message in production
      });
    }
    return res.status(500).json({
      status: "500",
      message: "Unknown error occurred",
    });
  }
};
export const getData = async (req: Request, res: Response): Promise<any> => {
  try {
    const getAllData = await Product.find();
    if (getAllData.length > 0) {
      return res.status(200).json({
        status: "success",
        message: "Data returned Successfully",
        data: getAllData,
      });
    } else {
      return res.status(400).json({
        status: "fail",
        message: "Fail to return Data",
        data: getAllData,
      });
    }
  } catch (e: any) {
    return res.status(404).json({
      status: "success",
      message: "Data returned Successfully",
      error: e.message,
    });
  }
};
export const selectedProduct = async (
  req: Request,
  res: Response
): Promise<any> => {
  try {
    const id = req.params.id;
    // console.log("id is ", id);
    const selectData = await Product.find({ _id: id });
    console.log("data", selectData);
    if (!selectData) {
      return res.status(400).json({
        status: "fail",
        data: selectData,
        message: "Data not found",
      });
    }
    return res.status(200).json({
      status: "success",
      data: selectData,
      message: "Data found successfully",
    });
  } catch (error: any) {
    return res.status(404).json({
      status: "error",
      error: error.message,
    });
  }
};
