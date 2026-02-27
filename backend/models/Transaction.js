import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    symbol: String,
    type: {
      type: String,
      enum: ["BUY", "SELL"],
    },
    price: Number,
    quantity: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Transaction", transactionSchema);