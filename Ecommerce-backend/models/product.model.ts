import mongoose, { Schema, Document, Model } from "mongoose";

interface Product extends Document {
  name: string;
  reviews: number;
  stars: number;
  image: string;
  sizes: string[];
  images: string[];
  colors: string[];
  description: string;
  tags: string[];
  category: string;
  serialNumber: string;
  isFavourite: boolean;
}
const ProductSchema: Schema<Product> = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  image: {
    type: String,
    required: true,
  },
  reviews: {
    type: Number,
    required: true,
  },
  stars: {
    type: Number,
    required: true,
  },
  sizes: {
    type: [String],
    required: true,
  },
  images: {
    type: [String],
    required: true,
  },
  colors: {
    type: [String],
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  tags: {
    type: [String],
    optional: true,
  },
  category: {
    type: String,
    required: true,
  },
  serialNumber: {
    type: String,
    required: true,
    unique: true,
  },
  isFavourite: {
    type: Boolean,
    default: false,
  },
});

const Product: Model<Product> = mongoose.model<Product>(
  "product",
  ProductSchema
);
export default Product;
