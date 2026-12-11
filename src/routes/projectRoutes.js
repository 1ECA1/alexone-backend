
import express from "express";

import {
  createProject,
  getPublishedProjects,
  getAllProjects,
  updateProject,
  deleteProject
} from "../controllers/projectController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";
import uploadProjectImage from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Public route: Get published projects
router.get("/", getPublishedProjects);

// Admin route: Get all projects
router.get("/admin", protectAdmin, getAllProjects);

// Admin route: Create project with image upload
router.post(
  "/",
  protectAdmin,
  uploadProjectImage,
  createProject
);

// Admin route: Update project with optional image upload
router.put(
  "/:id",
  protectAdmin,
  uploadProjectImage,
  updateProject
);

// Admin route: Delete project
router.delete("/:id", protectAdmin, deleteProject);

export default router;
