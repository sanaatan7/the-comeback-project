import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import z from "zod";
import { statusCode } from "../../types/enums/statusCode";
import { prisma } from "../../lib/prisma";
export const signupSchema = z.object({
  userName: z.string().min(4),
  password: z.string().min(6),
});

export const signup = async (req: Request, res: Response) => {
  const { data, success, error } = signupSchema.safeParse(req.body);
  if (!success) {
    res.status(statusCode.userSideError).json({
      message: "Invalid input format",
    });
    return;
  }
  const userName = data.userName.toLowerCase();
  const password = data.password;
  const hassedPassword = await bcrypt.hash(password, 7);
  const user = await prisma.user.findUnique({
    where: { username: userName },
  });
  if (user) {
    res.status(statusCode.userSideError).json({
      message: " User already exist",
    });
    return;
  }
  try {
    await prisma.user.create({
      data: {
        username: userName,
        password: hassedPassword,
      },
    });
    res.status(statusCode.success).json({
      message: "Signup successed",
    });
  } catch (err) {
    res.status(statusCode.error).json({
      messsage: "server side error",
      err,
    });
  }
};
