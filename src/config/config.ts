import dotenv from "dotenv";
dotenv.config();

const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing from environment variables");
}
export const config = {
  PORT: PORT,
  JWT_SECRET: JWT_SECRET,
};
