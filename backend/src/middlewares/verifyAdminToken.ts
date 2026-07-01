import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { getJwtSecret } from "../config/jwt";

export interface AuthRequest extends Request {
  admin?: {
    id: string;
    email: string;
  };
}

const JWT_SECRET = getJwtSecret();

// Middleware này cần app.use(cookieParser()) đã được cài ở server chính
// npm install cookie-parser && npm install -D @types/cookie-parser
export const verifyAdminToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.cookies?.admin_token;

    if (!token) {
      return res.status(401).json({ message: "Chưa đăng nhập" });
    }

    const decoded = jwt.verify(token, JWT_SECRET) as {
      id: string;
      email: string;
    };

    req.admin = decoded;
    next();
  } catch (error) {
    return res
      .status(401)
      .json({ message: "Phiên đăng nhập không hợp lệ hoặc đã hết hạn" });
  }
};