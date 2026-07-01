import mongoose from "mongoose";
import bcrypt from "bcrypt";

export interface AUser extends mongoose.Document {
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
}

const AdminUserSchema = new mongoose.Schema<AUser>(
  {
    email: {
      type: String,
      required: [true, "Vui lòng nhập email"],
      unique: [true, "Email đã tồn tại"],
      trim: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        "Vui lòng nhập đúng định dạng email",
      ],
    },
    password: {
      type: String,
      required: [true, "Vui lòng nhập mật khẩu"],
      minlength: [8, "Mật khẩu phải có ít nhất 8 ký tự"],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

AdminUserSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

const AdminUser = mongoose.model<AUser>("AdminUser", AdminUserSchema);

export default AdminUser;