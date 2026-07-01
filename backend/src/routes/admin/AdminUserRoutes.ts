import express from "express";
import {
  createUser,
  getAllUsers,
  login,
  logout,
  checkAuth,
} from "../../controllers/admin/AdminUserController";
import { verifyAdminToken } from "../../middlewares/verifyAdminToken";

const router = express.Router();

router.post("/login", login);
router.post("/create", createUser);
router.post("/logout", verifyAdminToken, logout);
router.get("/", verifyAdminToken, getAllUsers);
router.get("/me", verifyAdminToken, checkAuth);

export default router;