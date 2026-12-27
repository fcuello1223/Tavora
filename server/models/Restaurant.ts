import { Document, model, Schema, Types } from "mongoose";

export interface RestaurantInterface extends Document {
  name: string;
  slug: string;
  description: string;
  cuisine: string;
  location: string;
  address: string;
  image: string;
  chef: string;
  tags: string[];
  availableSlots: string[];
  priceRange: "$" | "$$" | "$$$" | "$$$$" | "$$$$$";
  status: "pending" | "approved" | "rejected";
  rating: number;
  reviewCount: number;
  totalSeats: number;
  featured: boolean;
  exclusive: boolean;
  owner: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const RestaurantSchema = new Schema<RestaurantInterface>(
  {
    name: { type: String, required: true, trim: true },
    slug: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      lowercase: true,
    },
    description: { type: String, required: true },
    cuisine: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    address: { type: String, required: true },
    image: { type: String, default: "" },
    chef: { type: String, required: true },
    tags: [{ type: String }],
    availableSlots: [{ type: String }],
    priceRange: {
      type: String,
      enum: ["$", "$$", "$$$", "$$$$", "$$$$$"],
      required: true,
    },
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    rating: { type: Number, default: 5.0, min: 1, max: 5 },
    reviewCount: { type: Number, default: 0 },
    totalSeats: { type: Number, default: 20 },
    featured: { type: Boolean, default: false },
    exclusive: { type: Boolean, default: false },
    owner: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true },
);

export const Restaurant = model<RestaurantInterface>("Restaurant", RestaurantSchema);
