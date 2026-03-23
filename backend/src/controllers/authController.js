import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";
import generateToken from "../utils/generateToken.js";
import { isMockMode } from "../utils/mockStore.js";

export const loginAdmin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (isMockMode()) {
    const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMe123!";
    if (email !== adminEmail || password !== adminPassword) {
      res.status(401);
      throw new Error("Invalid credentials");
    }
    return res.json({
      success: true,
      token: generateToken({ id: "mock-admin", role: "admin" }),
      user: { id: "mock-admin", name: "Admin User", email: adminEmail, role: "admin" },
    });
  }

  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid credentials");
  }

  res.json({
    success: true,
    token: generateToken({ id: user._id, role: user.role }),
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, user: req.user });
});
