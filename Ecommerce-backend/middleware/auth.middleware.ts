import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

declare module "express-serve-static-core" {
  interface Request {
    user?: {
      userId: string;
    };
  }
}

const generateAccessToken = (userId: string) => {
  return jwt.sign({ id: userId }, process.env.ACCESS_TOKEN_SECRET!, {
    expiresIn: process.env.ACCESS_TOKEN_EXPIRE,
  });
};

export const authMiddleWare = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<any> => {
  try {
    const authHeader = req.header("Authorization");
    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.split(" ")[1];

      const secret = process.env.ACCESS_TOKEN_SECRET;
      if (!secret) {
        return res.status(500).json({ message: "JWT secret not configured" });
      }

      const decoded = jwt.verify(token, secret);

      if (typeof decoded === "object" && "id" in decoded) {
        req.user = { userId: decoded.id as string };
        return next();
      } else {
        return res.status(401).json({ message: "Invalid token payload" });
      }
    } else {
      return res
        .status(401)
        .json({ status: "401", message: "Unauthorized: No token provided" });
    }
  } catch (error: any) {
    console.error("JWT Auth Error:", error.message);
    return res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
};

export const refreshToken = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<any> => {
  try {
    console.log("in the refresh function ");
    const { token } = req.body;
    // console.log("Token", token);
    if (!token) {
      return res.status(401).json({ message: "Access token required" });
    }

    const decoded: any = jwt.decode(token);
    console.log("decoded in refreshtoken", decoded);

    if (!decoded?.id) {
      return res.status(403).json({ message: "Invalid access token" });
    }

    const newAccessToken = generateAccessToken(decoded.id);

    console.log("response is this : ", newAccessToken);
    return res.status(200).json({ accessToken: newAccessToken });
  } catch (error: any) {
    console.error("Refresh error:", error.message);
    return res.status(403).json({ message: "Token refresh failed" });
  }
};
