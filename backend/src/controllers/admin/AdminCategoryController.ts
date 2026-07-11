import { Request, Response } from "express";
import mongoose from "mongoose";
import Category from "../../models/Category";

// [POST] /admin/categories/create - Tạo danh mục mới
export const createCategory = async (req: Request, res: Response) => {
  try {
    const { name, description } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Vui lòng nhập tên danh mục",
      });
    }

    const existingCategory = await Category.findOne({ name: name.trim() });
    if (existingCategory) {
      return res.status(409).json({ message: "Danh mục đã tồn tại" });
    }

    const newCategory = await Category.create({
      name: name.trim(),
      description: description?.trim() || "",
    });

    return res.status(201).json({
      message: "Tạo danh mục thành công",
      category: {
        id: newCategory._id,
        name: newCategory.name,
        description: newCategory.description,
      },
    });
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      const firstMessage = Object.values(error.errors)[0]?.message;
      return res.status(400).json({ message: firstMessage });
    }

    console.error("createCategory error:", error);
    return res.status(500).json({ message: "Lỗi server, vui lòng thử lại" });
  }
};

// [GET] /admin/categories - Lấy danh sách danh mục
export const getAllCategories = async (req: Request, res: Response) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Lấy danh sách danh mục thành công",
      total: categories.length,
      categories,
    });
  } catch (error) {
    console.error("getAllCategories error:", error);
    return res.status(500).json({ message: "Lỗi server, vui lòng thử lại" });
  }
};
