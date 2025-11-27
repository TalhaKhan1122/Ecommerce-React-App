import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
dotenv.config({
  path: path.resolve(__dirname, `../env/.env.${process.env.ENVIRONMENT}`),
});
// console.log("path", path);
const url = process.env.MONGO_URI;
if (!url) {
  throw new Error("Mongo does not getting environment variables loaded");
}
console.log("url", url);
const connectDB = async (): Promise<void> => {
  console.log("Connecting to MongoDB....");
  try {
    await mongoose.connect(url);
    console.log(`Db Connected Successfully to: ${process.env.ENVIRONMENT}`);
  } catch (e: any) {
    console.log(
      `Error While Connecting With DB to:${process.env.ENVIRONMENT}`,
      e
    );
  }
};
export default connectDB;
