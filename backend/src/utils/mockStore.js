import { blogPostsSeed, certificatesSeed, profileSeed, projectsSeed, skillsSeed, testimonialsSeed, timelineSeed } from "../data/defaultPortfolio.js";

const withId = (item, index) => ({ _id: item._id || `mock-${index + 1}-${Math.random().toString(36).slice(2, 8)}`, ...item });

export const mockStore = {
  profile: { _id: "mock-profile", ...profileSeed },
  projects: projectsSeed.map(withId),
  skills: skillsSeed.map(withId),
  certificates: certificatesSeed.map(withId),
  timeline: timelineSeed.map(withId),
  testimonials: testimonialsSeed.map(withId),
  blogPosts: blogPostsSeed.map(withId),
  messages: [],
};

export const isMockMode = () => process.env.USE_MOCK_DATA === "true";

export const getCollection = (name) => {
  if (!(name in mockStore)) throw new Error(`Unknown mock collection: ${name}`);
  return mockStore[name];
};

export const createMockItem = (collection, payload) => {
  const item = { _id: `mock-${Date.now()}`, ...payload };
  mockStore[collection].unshift(item);
  return item;
};

export const updateMockItem = (collection, id, payload) => {
  const list = mockStore[collection];
  const index = list.findIndex((item) => item._id === id);
  if (index === -1) return null;
  list[index] = { ...list[index], ...payload };
  return list[index];
};

export const deleteMockItem = (collection, id) => {
  const list = mockStore[collection];
  const index = list.findIndex((item) => item._id === id);
  if (index === -1) return null;
  const [removed] = list.splice(index, 1);
  return removed;
};
