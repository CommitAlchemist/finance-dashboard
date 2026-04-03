import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  role: {
    type: String,
    enum: ["viewer", "analyst", "admin"],
    default: "viewer",
  },
  status: {
    type: "String",
    enum: ["Active", "Inactive"],
    default: "Active",
  },
});
export const User = mongoose.model("User", userSchema);
