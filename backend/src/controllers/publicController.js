import PortfolioProfile from "../models/PortfolioProfile.js";
import Project from "../models/Project.js";
import Skill from "../models/Skill.js";
import Certificate from "../models/Certificate.js";
import TimelineItem from "../models/TimelineItem.js";
import Testimonial from "../models/Testimonial.js";
import BlogPost from "../models/BlogPost.js";
import asyncHandler from "../utils/asyncHandler.js";
import { isMockMode, mockStore } from "../utils/mockStore.js";

export const getPortfolioBundle = asyncHandler(async (_req, res) => {
  if (isMockMode()) {
    const categories = ["All", ...new Set(mockStore.projects.map((project) => project.category))];
    return res.json({
      success: true,
      data: {
        profile: mockStore.profile,
        projects: mockStore.projects,
        skills: mockStore.skills,
        certificates: mockStore.certificates,
        timeline: mockStore.timeline,
        testimonials: mockStore.testimonials,
        blogPosts: mockStore.blogPosts,
        projectCategories: categories,
      },
    });
  }

  const [profile, projects, skills, certificates, timeline, testimonials, blogPosts] = await Promise.all([
    PortfolioProfile.findOne(),
    Project.find().sort({ featured: -1, createdAt: -1 }),
    Skill.find().sort({ order: 1, createdAt: 1 }),
    Certificate.find().sort({ createdAt: -1 }),
    TimelineItem.find().sort({ order: 1, createdAt: 1 }),
    Testimonial.find().sort({ createdAt: -1 }),
    BlogPost.find().sort({ createdAt: -1 }),
  ]);

  const categories = ["All", ...new Set(projects.map((project) => project.category))];
  res.json({ success: true, data: { profile, projects, skills, certificates, timeline, testimonials, blogPosts, projectCategories: categories } });
});

export const getProjectBySlug = asyncHandler(async (req, res) => {
  const project = isMockMode() ? mockStore.projects.find((item) => item.slug === req.params.slug) : await Project.findOne({ slug: req.params.slug });
  if (!project) {
    res.status(404);
    throw new Error("Project not found");
  }
  res.json({ success: true, data: project });
});
