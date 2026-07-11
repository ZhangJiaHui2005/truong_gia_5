import mongoose from "mongoose";

export interface CategoryDocument extends mongoose.Document {
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new mongoose.Schema<CategoryDocument>(
  {
    name: {
      type: String,
      required: [true, "Vui lòng nhập tên danh mục"],
      unique: [true, "Danh mục đã tồn tại"],
      trim: true,
      maxlength: [100, "Tên danh mục không được vượt quá 100 ký tự"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Mô tả không được vượt quá 500 ký tự"],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

const Category = mongoose.model<CategoryDocument>("Category", CategorySchema);

export default Category;
