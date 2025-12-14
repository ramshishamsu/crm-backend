import express from "express";
import {
  createCase,
  getCases,
  updateCase
} from "../controllers/caseController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createCase);
router.get("/", authMiddleware, getCases);
router.patch("/:id", authMiddleware, updateCase);

export default router;
