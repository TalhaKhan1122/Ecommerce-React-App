// routes/Ecommerce.routes.ts
import EcommerceData from "../controllers/Ecommerce.controller"; // ✅ importing the function directly
import express from "express";
const router = express.Router();

router.post("/Ecommerce", EcommerceData); // ✅ using function directly

export default router;
