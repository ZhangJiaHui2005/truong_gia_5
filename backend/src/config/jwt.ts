import path from "path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

export const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    console.warn("JWT_SECRET is not set, using development fallback");
    return "dev-secret-change-me";
  }

  return secret;
};
