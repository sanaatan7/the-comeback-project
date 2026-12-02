import type { NextFunction, Request, Response } from "express";
import type { JwtPayload } from "jsonwebtoken";
import jwt from "jsonwebtoken";
import z from "zod";
import { config } from "../config/config";
import { statusCode } from "../../types/enums/statusCode";
import { prisma } from "../../lib/prisma";

interface TokenPayload extends JwtPayload {
  userId: number;
}

const orgSchema = z.object({
  orgTitle: z.string().min(7),
});

export const verifyUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.token;
  if (!token) {
    res.status(statusCode.userSideError).json({
      message: "Token missing midwayyy",
    });
    return;
  }
  const decoded = jwt.verify(token, config.JWT_SECRET) as TokenPayload;
  const userId = decoded.userId;
  try {
    const usr = await prisma.user.findUnique({
      where: {
        id: userId,
      },
    });
    if (!usr) {
      res.status(statusCode.error).json({
        message: "INvalid user",
      });
      return;
    }
    req.userId = userId
    next();
  } catch (error) {
    res.status(statusCode.error).json({
      error,
    });
  }
};
