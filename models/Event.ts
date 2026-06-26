import mongoose from "mongoose";

const EventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    location: { type: String, required: true },
    date: { type: Date, required: true },
    price: { type: Number, required: true },
    capacity: { type: Number, required: true, default: 100 },
    attendees: { type: Number, default: 0 },
    category: { type: String, required: true },
    imageUrl: { type: String, default: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop" },
  },
  { timestamps: true }
);

export const Event =
  mongoose.models.Event || mongoose.model("Event", EventSchema);