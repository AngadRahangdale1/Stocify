import mongoose from "mongoose";

const querySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    status: { type: String, enum: ["open", "replied"], default: "open" },
    ownerReply: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.model("Query", querySchema);
