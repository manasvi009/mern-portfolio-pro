import dotenv from "dotenv";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import PortfolioProfile from "../models/PortfolioProfile.js";
import Skill from "../models/Skill.js";
import Project from "../models/Project.js";
import Certificate from "../models/Certificate.js";
import TimelineItem from "../models/TimelineItem.js";
import Testimonial from "../models/Testimonial.js";
import BlogPost from "../models/BlogPost.js";
import { profileSeed, skillsSeed, projectsSeed, certificatesSeed, timelineSeed, testimonialsSeed, blogPostsSeed } from "./defaultPortfolio.js";

dotenv.config();

const seed = async () => {
  await connectDB();

  await Promise.all([
    User.deleteMany(),
    PortfolioProfile.deleteMany(),
    Skill.deleteMany(),
    Project.deleteMany(),
    Certificate.deleteMany(),
    TimelineItem.deleteMany(),
    Testimonial.deleteMany(),
    BlogPost.deleteMany(),
  ]);

  const admin = new User({
    name: "Admin User",
    email: process.env.ADMIN_EMAIL || "admin@example.com",
    password: process.env.ADMIN_PASSWORD || "ChangeMe123!",
  });

  await admin.save();
  await PortfolioProfile.create(profileSeed);
  await Skill.insertMany(skillsSeed);
  await Project.insertMany(projectsSeed);
  await Certificate.insertMany(certificatesSeed);
  await TimelineItem.insertMany(timelineSeed);
  await Testimonial.insertMany(testimonialsSeed);
  await BlogPost.insertMany(blogPostsSeed);

  console.log("Seed complete");
  process.exit(0);
};

seed().catch((error) => {
  console.error("Seed failed", error);
  process.exit(1);
});
