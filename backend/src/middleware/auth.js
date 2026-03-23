import jwt from "jsonwebtoken";
import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";
import { isMockMode } from "../utils/mockStore.js";

export const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    res.status(401);
    throw new Error("Not authorized");
  }

  const token = header.split(" ")[1];
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  if (isMockMode()) {
    req.user = { _id: decoded.id, email: process.env.ADMIN_EMAIL || "admin@example.com", role: decoded.role || "admin" };
    return next();
  }

  const user = await User.findById(decoded.id).select("-password");
  if (!user) {
    res.status(401);
    throw new Error("Invalid token");
  }

  req.user = user;
  next();
});
