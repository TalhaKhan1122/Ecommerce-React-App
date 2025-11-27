import mongoose, { Document, Schema, Model } from "mongoose";

interface IUser extends Document {
  userName: string;
  password: string;
  email: string;
  cartId: mongoose.Types.ObjectId;
  lastActivity: Date;
}

const User: Schema<IUser> = new Schema({
  userName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  cartId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "cart",
  },
  lastActivity: {
    type: Date,
    default: Date.now(),
  },
});

const UserModel: Model<IUser> = mongoose.model<IUser>("user", User);
export default UserModel;
