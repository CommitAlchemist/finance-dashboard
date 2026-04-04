import mongoose from "mongoose";
const recordSchema = new mongoose.Schema(
  {
    amount: {
      type: Number,
      required: true,
    },
    type: {
      type: String,
      enum: ["income", "expense"],
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    note: {
      type: String,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);
recordSchema.index(
  { category: 1, type: 1, note: 1, date: 1, user: 1 },
  { unique: true },
);
export const Record = mongoose.model("Record", recordSchema);
