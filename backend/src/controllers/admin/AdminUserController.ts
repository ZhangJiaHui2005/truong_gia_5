import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import AdminUser from "../../models/AdminUser";
import { AuthRequest } from "../../middlewares/verifyAdminToken";
import { getJwtSecret } from "../../config/jwt";

const JWT_SECRET = getJwtSecret();

// [POST] /admin/users - Tạo tài khoản admin mới
export const createUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Vui lòng nhập đầy đủ email và mật khẩu",
      });
    }

    const existingUser = await AdminUser.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email đã tồn tại" });
    }

    // Password sẽ tự động được hash bởi pre('save') hook trong model
    const newUser = await AdminUser.create({ email, password });

    return res.status(201).json({
      message: "Tạo tài khoản thành công",
      user: {
        id: newUser._id,
        email: newUser.email,
      },
    });
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      const firstMessage = Object.values(error.errors)[0]?.message;
      return res.status(400).json({ message: firstMessage });
    }

    console.error("createUser error:", error);
    return res.status(500).json({ message: "Lỗi server, vui lòng thử lại" });
  }
};

// [POST] /admin/login - Đăng nhập admin
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Vui lòng nhập đầy đủ email và mật khẩu",
      });
    }

    const user = await AdminUser.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Email hoặc mật khẩu không đúng" });
    }

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(401).json({ message: "Email hoặc mật khẩu không đúng" });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.cookie("admin_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000, // 1 ngày
    });

    return res.status(200).json({
      message: "Đăng nhập thành công",
      user: {
        id: user._id,
        email: user.email,
      },
      token, // trả kèm token nếu frontend muốn tự lưu (vd: localStorage)
    });
  } catch (error) {
    console.error("login error:", error);
    return res.status(500).json({ message: "Lỗi server, vui lòng thử lại" });
  }
};

// [POST] /admin/logout - Đăng xuất admin
export const logout = async (req: Request, res: Response) => {
  try {
    res.clearCookie("admin_token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return res.status(200).json({ message: "Đăng xuất thành công" });
  } catch (error) {
    console.error("logout error:", error);
    return res.status(500).json({ message: "Lỗi server, vui lòng thử lại" });
  }
};

// [GET] /admin/users - Lấy danh sách toàn bộ admin user
export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await AdminUser.find().select("-password");

    return res.status(200).json({
      message: "Lấy danh sách người dùng thành công",
      total: users.length,
      users,
    });
  } catch (error) {
    console.error("getAllUsers error:", error);
    return res.status(500).json({ message: "Lỗi server, vui lòng thử lại" });
  }
};

// [GET] /admin/me - Kiểm tra trạng thái đăng nhập (dùng cho frontend route guard)
// Route này cần đi qua middleware verifyAdminToken trước
export const checkAuth = async (req: AuthRequest, res: Response) => {
  return res.status(200).json({ admin: req.admin });
};