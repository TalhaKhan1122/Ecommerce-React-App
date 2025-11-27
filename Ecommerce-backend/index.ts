import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.config";
import ecommerceRoutes from "./routes/Ecommerce.route";
import path from "path";
const app = express();
app.use(express.json());

dotenv.config({
  path: path.resolve(__dirname, `../env/env.${process.env.ENVIRONMENT}`),
});
const port = process.env.PORT || 4001;
connectDB();

app.use("/api", ecommerceRoutes);

app.listen(port, () => {
  console.log(`Server is Listening on port:${port}`);
});
