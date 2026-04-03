import mongoose from "mongoose";
import "dotenv/config";
export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connection is established");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};
