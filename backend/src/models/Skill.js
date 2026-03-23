import mongoose from "mongoose";

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    level: { type: Number, required: true, min: 0, max: 100 },
    icon: { type: String, default: "Code2" },
    accent: { type: String, default: "from-cyan-500 to-blue-600" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Skill = mongoose.model("Skill", skillSchema);
export default Skill;
