import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { signupSchema } from "./signup.controller";
import { statusCode } from "../../types/enums/statusCode";
import { prisma } from "../../lib/prisma";
import bcrypt from "bcrypt";
import { config } from "../config/config";

export const signin = async (req: Request, res: Response) => {
  const { data, success, error } = signupSchema.safeParse(req.body);
  if (!success) {
    res.status(statusCode.userSideError).json({
      message: "Invalid input ",
    });
    return;
  }
  const userName = data.userName.toLowerCase();
  const password = data.password;

  const usr = await prisma.user.findUnique({
    where: {
      username: userName,
    },
  });
  if (!usr) {
    res.status(statusCode.userSideError).json({
      message: "Invalid user name.",
    });
    return;
  }
  const isMatched = await bcrypt.compare(password, usr.password);
  if (!isMatched) {
    res.status(statusCode.userSideError).json({
      message: "Invalid password",
    });
    return;
  }
  const token = jwt.sign({ userId: usr.id }, config.JWT_SECRET, {
    expiresIn: "8h",
  });
  res.status(statusCode.success).json({
    message: "signin success",
    jwt_token: token,
  });
};
