import express from "express";
import { body } from "express-validator";
import { getMe, loginAdmin } from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";
import { handleValidation } from "../middleware/validate.js";

const router = express.Router();

router.post(
  "/login",
  [body("email").isEmail(), body("password").isLength({ min: 8 })],
  handleValidation,
  loginAdmin
);
router.get("/me", protect, getMe);

export default router;
