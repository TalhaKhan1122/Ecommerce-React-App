import { Request, Response } from "express";
import UserModel from "../models/users.model";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.resolve(__dirname, `../env/env.${process.env.ENVIRONMENT}`),
});
const JWT_SECRET = process.env.ACCESS_TOKEN_SECRET;

export const signUp = async (req: Request, res: Response): Promise<any> => {
  try {
    const { userName, email, password } = req.body;
    const encryptedPassword = await bcrypt.hash(password, 10);
    console.log("eneded", encryptedPassword);
    const user = await UserModel.create({
      userName,
      email,
      password: encryptedPassword,
    });
    user.save();
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "1m" });
    user
      ? res.status(200).json({
          status: "sucess",
          message: "user created successfully",
          data: {
            userName,
            email,
            token,
          },
        })
      : res.status(400).json({
          status: "fail",
          message: "fail while creating user",
          data: user,
        });
  } catch (e: any) {
    res.status(404).json({
      status: "error",
      error: e.message,
    });
  }
};

export const login = async (req: Request, res: Response): Promise<any> => {
  try {
    const { email, password } = req.body;
    const user = await UserModel.findOne({
      email,
    });
    if (!user) {
      return res.status(400).json({
        status: "fail",
        message: "user does not exist",
        data: user,
      });
    }
    const matchPassword = await bcrypt.compare(password, user.password);
    if (!matchPassword) {
      return res.status(401).json({
        status: "fail",
        message: "Invalid password",
      });
    }
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "1m" });

    return res.status(200).json({
      status: "success",
      message: "User exist",
      data: {
        userName: user.userName,
        email: user.email,
        token,
      },
    });
  } catch (e: any) {
    res.status(404).json({
      status: "error",
      error: e.message,
    });
  }
};
