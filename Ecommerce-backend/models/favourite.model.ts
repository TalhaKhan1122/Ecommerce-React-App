import mongoose, { Schema, Document, Model } from "mongoose";

interface FavouriteItem {
  _id?: mongoose.Schema.Types.ObjectId;
  name: string;
  image: string;
  price: number;
}

export interface FavouriteDocument extends Document {
  userId: mongoose.Types.ObjectId;
  items: FavouriteItem[];
}

const FavouriteItemSchema = new Schema<FavouriteItem>({
  name: { type: String, required: true },
  image: { type: String, required: true },
  price: { type: Number, required: true },
});

const FavouriteSchema: Schema<FavouriteDocument> = new Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  items: {
    type: [FavouriteItemSchema],
    required: true,
    default: [],
  },
});

const Favourite: Model<FavouriteDocument> = mongoose.model<FavouriteDocument>(
  "Favourite",
  FavouriteSchema
);

export default Favourite;
