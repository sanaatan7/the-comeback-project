import type { NextFunction, Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import { statusCode } from "../../types/enums/statusCode";

export const boardOfOrg = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const boardId = Number(req.params.boardId);
  try {
    const findBoard = await prisma.board.findFirst({
      where: {
        id: boardId,
      },
    });
    if (!findBoard) {
      res.status(statusCode.userSideError).json({
        message: "Board isn't exist",
      });
      return;
    }
    const org = await prisma.organization.findUnique({
      where: {
        id: findBoard.orgId,
      },
    });
    if (!org) {
      res.status(statusCode.userSideError).json({
        message: "Invalid org of the given board",
      });
      return;
    }
    req.adminOfBoard = org.admin;
    next();
  } catch (err) {
    console.log(err);
    res.status(statusCode.userSideError).json({
      message: "Unexpected error",
    });
  }
};
