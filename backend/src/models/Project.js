import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    longDescription: { type: String, required: true },
    category: { type: String, required: true },
    techStack: [{ type: String }],
    githubUrl: String,
    liveUrl: String,
    imageUrl: String,
    featured: { type: Boolean, default: false },
    metrics: [String],
  },
  { timestamps: true }
);

const Project = mongoose.model("Project", projectSchema);
export default Project;
