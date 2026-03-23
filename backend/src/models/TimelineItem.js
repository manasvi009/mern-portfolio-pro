import mongoose from "mongoose";

const timelineItemSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["education", "experience", "achievement", "certification"], required: true },
    title: { type: String, required: true },
    organization: { type: String, required: true },
    duration: { type: String, required: true },
    description: { type: String, required: true },
    location: String,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const TimelineItem = mongoose.model("TimelineItem", timelineItemSchema);
export default TimelineItem;
