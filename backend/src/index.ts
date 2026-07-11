import cors from "cors";
import dotenv from "dotenv";
import express, { Express } from "express";
import { connectDB } from "./config/db";
import AdminUserRoutes from "./routes/admin/AdminUserRoutes";
import AdminCategoryRoutes from "./routes/admin/AdminCategoryRoutes";
import cookieParser from "cookie-parser";

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 5000;

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/admin/users", AdminUserRoutes);
app.use("/api/admin/categories", AdminCategoryRoutes);

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
});