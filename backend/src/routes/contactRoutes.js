import express from "express";
import { body } from "express-validator";
import { createMessage } from "../controllers/contactController.js";
import { handleValidation } from "../middleware/validate.js";

const router = express.Router();

router.post(
  "/",
  [
    body("name").trim().notEmpty(),
    body("email").isEmail(),
    body("subject").trim().notEmpty(),
    body("message").trim().isLength({ min: 10 }),
  ],
  handleValidation,
  createMessage
);

export default router;
