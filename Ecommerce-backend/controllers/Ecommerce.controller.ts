// controllers/Ecommerce.controller.ts

import { Request, Response } from "express";
import EcommerceModel from "../models/Ecommerce.model";

const EcommerceData = async (req: Request, res: Response) => {
  try {
    const data = req.body;
    const createDbData = await EcommerceModel.create(data);
    if (createDbData) {
      return res.status(200).json({
        status: "200",
        message: "Data created",
        data: createDbData,
      });
    }
  } catch (error: any) {
    return res.status(400).json({
      status: "400",
      message: "Error while creating data",
      error,
    });
  }
};
export default EcommerceData;