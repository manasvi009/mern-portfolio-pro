import express from "express";
import { protect } from "../middleware/auth.js";
import {
  createEntity,
  deleteEntity,
  getDashboardData,
  updateEntity,
  upsertProfile,
} from "../controllers/adminController.js";

const router = express.Router();

router.use(protect);
router.get("/dashboard", getDashboardData);
router.put("/profile", upsertProfile);
router.post("/:collection", createEntity);
router.put("/:collection/:id", updateEntity);
router.delete("/:collection/:id", deleteEntity);

export default router;
