import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { protect } from "../middleware/auth.js";
import { handleUpload } from "../controllers/uploadController.js";

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsRoot = path.join(__dirname, "..", "..", "uploads");
const allowedFolders = new Set(["projects", "certificates", "profiles", "resumes"]);

const storage = multer.diskStorage({
  destination: (req, _file, cb) => {
    const folder = req.params.folder;
    if (!allowedFolders.has(folder)) {
      return cb(new Error("Invalid upload folder"));
    }
    req.uploadFolder = folder;
    cb(null, path.join(uploadsRoot, folder));
  },
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${path.extname(file.originalname)}`);
  },
});

const upload = multer({ storage });

router.post("/:folder", protect, upload.single("file"), handleUpload);

export default router;
