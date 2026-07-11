import express from "express";
import {
  createCategory,
  getAllCategories,
} from "../../controllers/admin/AdminCategoryController";
import { verifyAdminToken } from "../../middlewares/verifyAdminToken";

const router = express.Router();

router.post("/create", verifyAdminToken, createCategory);
router.get("/", verifyAdminToken, getAllCategories);

export default router;
