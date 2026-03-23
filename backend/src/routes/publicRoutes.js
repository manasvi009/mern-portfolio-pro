import express from "express";
import { getPortfolioBundle, getProjectBySlug } from "../controllers/publicController.js";

const router = express.Router();

router.get("/portfolio", getPortfolioBundle);
router.get("/projects/:slug", getProjectBySlug);

export default router;
