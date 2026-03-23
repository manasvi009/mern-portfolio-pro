import mongoose from "mongoose";

const socialSchema = new mongoose.Schema({ label: String, url: String, icon: String }, { _id: false });
const serviceSchema = new mongoose.Schema({ title: String, description: String, icon: String }, { _id: false });
const resumeSchema = new mongoose.Schema({ title: String, fileUrl: String, previewImage: String, updatedAtLabel: String }, { _id: false });
const achievementSchema = new mongoose.Schema({ label: String, value: Number, suffix: String }, { _id: false });
const githubStatsSchema = new mongoose.Schema({ username: String, overviewImage: String, streakImage: String, topLangsImage: String }, { _id: false });
const codingProfileSchema = new mongoose.Schema({ platform: String, username: String, rating: String, solved: String, url: String }, { _id: false });

const portfolioProfileSchema = new mongoose.Schema({
  developerName: { type: String, required: true },
  title: { type: String, required: true },
  tagline: { type: String, required: true },
  heroDescription: { type: String, required: true },
  about: { type: String, required: true },
  careerGoal: { type: String, required: true },
  location: String,
  email: String,
  phone: String,
  avatarUrl: String,
  yearsExperience: String,
  clientsServed: String,
  projectCount: String,
  education: [String],
  highlights: [String],
  socials: [socialSchema],
  services: [serviceSchema],
  currentlyLearning: [String],
  achievementCounters: [achievementSchema],
  githubStats: githubStatsSchema,
  codingProfiles: [codingProfileSchema],
  resume: resumeSchema,
}, { timestamps: true });

const PortfolioProfile = mongoose.model("PortfolioProfile", portfolioProfileSchema);
export default PortfolioProfile;
