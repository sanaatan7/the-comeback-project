import type { NextFunction, Request, Response } from "express";
import { statusCode } from "../../types/enums/statusCode";

export const authTodelMember = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const adminId = req.userId;
  const adminOfBoard = req.adminOfBoard;
  if (adminOfBoard == null || adminId == null) {
    throw new Error("Data missing from boardOfOrg middleware");
  }
  if (adminId != adminOfBoard) {
    res.status(statusCode.userSideError).json({
      message: "User don't has authority to delete member from board",
    });
    return;
  }
  next();
};
