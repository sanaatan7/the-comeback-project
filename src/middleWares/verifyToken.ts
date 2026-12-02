import type { NextFunction, Request, Response } from "express";
import { statusCode } from "../../types/enums/statusCode";

export const verifyToken = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const token = req.headers.authorization;
  if (!token) {
    res.status(statusCode.userSideError).json({
      message: "token missing",
    });
    return;
  }
  req.token = token;
  next();
};
