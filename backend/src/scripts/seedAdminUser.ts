import mongoose from "mongoose";
import dotenv from "dotenv";
import AdminUser from "../models/AdminUser";

dotenv.config();

// ⚠️ Sửa email/password bên dưới trước khi chạy
const EMAIL = "huygiatruong2005@gmail.com";
const PASSWORD = "Truonggia5"; // >= 8 ký tự theo rule của model

async function seedAdmin() {
  try {
    const uri = process.env.MONGO_URI as string; // đổi tên biến này nếu .env bạn đặt khác

    if (!uri) {
      throw new Error("Không tìm thấy MONGODB_URI trong .env");
    }

    await mongoose.connect(uri);
    console.log("Đã kết nối MongoDB");

    const existing = await AdminUser.findOne({ email: EMAIL });
    if (existing) {
      console.log(`Admin với email "${EMAIL}" đã tồn tại, bỏ qua.`);
      return;
    }

    // password sẽ tự động được hash bởi pre('save') hook trong model
    const admin = await AdminUser.create({ email: EMAIL, password: PASSWORD });

    console.log("Tạo admin user thành công:");
    console.log({ id: admin._id, email: admin.email });
  } catch (error) {
    console.error("Lỗi khi tạo admin user:", error);
  } finally {
    await mongoose.disconnect();
    console.log("Đã ngắt kết nối MongoDB");
  }
}

seedAdmin();