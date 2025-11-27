import mongoose, { Schema, Document, Model } from "mongoose";
interface EcommerceData extends Document {
  name: string;
  reviews: number;
  stars: number;
  sizes: string[];
  colors: string[];
  description: string;
  tags: string[];
  category: string;
  serialNumber: string;
  isFavourite: boolean;
}
const EcommerceData: Schema<EcommerceData> = new Schema({
  name: {
    type: String,
    required: true,
    unique: true,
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
    required:true,
  },
  serialNumber: {
    type: String,
    required:true,
    unique:true
  },
  isFavourite: {
    type: Boolean,
    default: false,
  },
});

const EcommerceModel: Model<EcommerceData> = mongoose.model<EcommerceData>(
  "EcommerceData",
  EcommerceData
);
export default EcommerceModel;
