import mongoose from "mongoose";
import { isMockMode } from "../utils/mockStore.js";

const connectDB = async () => {
  if (isMockMode()) {
    console.log("Running backend in mock-data mode");
    return;
  }

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error("MONGODB_URI is not defined");
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected");
};

export default connectDB;
