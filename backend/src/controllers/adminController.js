import PortfolioProfile from "../models/PortfolioProfile.js";
import Project from "../models/Project.js";
import Skill from "../models/Skill.js";
import Certificate from "../models/Certificate.js";
import TimelineItem from "../models/TimelineItem.js";
import Message from "../models/Message.js";
import Testimonial from "../models/Testimonial.js";
import BlogPost from "../models/BlogPost.js";
import asyncHandler from "../utils/asyncHandler.js";
import { createMockItem, deleteMockItem, getCollection, isMockMode, mockStore, updateMockItem } from "../utils/mockStore.js";

const modelMap = {
  projects: Project,
  skills: Skill,
  certificates: Certificate,
  timeline: TimelineItem,
  testimonials: Testimonial,
  blogPosts: BlogPost,
  messages: Message,
};

export const getDashboardData = asyncHandler(async (_req, res) => {
  if (isMockMode()) {
    return res.json({ success: true, data: mockStore });
  }

  const [profile, projects, skills, certificates, timeline, messages, testimonials, blogPosts] = await Promise.all([
    PortfolioProfile.findOne(),
    Project.find().sort({ createdAt: -1 }),
    Skill.find().sort({ order: 1 }),
    Certificate.find().sort({ createdAt: -1 }),
    TimelineItem.find().sort({ order: 1 }),
    Message.find().sort({ createdAt: -1 }),
    Testimonial.find().sort({ createdAt: -1 }),
    BlogPost.find().sort({ createdAt: -1 }),
  ]);

  res.json({ success: true, data: { profile, projects, skills, certificates, timeline, messages, testimonials, blogPosts } });
});

export const upsertProfile = asyncHandler(async (req, res) => {
  if (isMockMode()) {
    mockStore.profile = { ...mockStore.profile, ...req.body };
    return res.json({ success: true, data: mockStore.profile, message: "Profile updated" });
  }

  const profile = await PortfolioProfile.findOneAndUpdate({}, req.body, { new: true, upsert: true, runValidators: true });
  res.json({ success: true, data: profile, message: "Profile updated" });
});

export const createEntity = asyncHandler(async (req, res) => {
  if (req.params.collection === "messages") {
    res.status(400);
    throw new Error("Invalid collection");
  }

  if (isMockMode()) {
    const collection = req.params.collection;
    getCollection(collection);
    const entity = createMockItem(collection, req.body);
    return res.status(201).json({ success: true, data: entity, message: "Created successfully" });
  }

  const Model = modelMap[req.params.collection];
  if (!Model) {
    res.status(400);
    throw new Error("Invalid collection");
  }
  const entity = await Model.create(req.body);
  res.status(201).json({ success: true, data: entity, message: "Created successfully" });
});

export const updateEntity = asyncHandler(async (req, res) => {
  if (isMockMode()) {
    const entity = updateMockItem(req.params.collection, req.params.id, req.body);
    if (!entity) {
      res.status(404);
      throw new Error("Record not found");
    }
    return res.json({ success: true, data: entity, message: "Updated successfully" });
  }

  const Model = modelMap[req.params.collection];
  if (!Model) {
    res.status(400);
    throw new Error("Invalid collection");
  }
  const entity = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!entity) {
    res.status(404);
    throw new Error("Record not found");
  }
  res.json({ success: true, data: entity, message: "Updated successfully" });
});

export const deleteEntity = asyncHandler(async (req, res) => {
  if (isMockMode()) {
    const entity = deleteMockItem(req.params.collection, req.params.id);
    if (!entity) {
      res.status(404);
      throw new Error("Record not found");
    }
    return res.json({ success: true, message: "Deleted successfully" });
  }

  const Model = modelMap[req.params.collection];
  if (!Model) {
    res.status(400);
    throw new Error("Invalid collection");
  }
  const entity = await Model.findByIdAndDelete(req.params.id);
  if (!entity) {
    res.status(404);
    throw new Error("Record not found");
  }
  res.json({ success: true, message: "Deleted successfully" });
});
