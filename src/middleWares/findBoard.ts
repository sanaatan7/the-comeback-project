import type { NextFunction, Request, Response } from "express";
import { statusCode } from "../../types/enums/statusCode";
import { prisma } from "../../lib/prisma";

export const findBoard = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const boardId = Number(req.params.boardId);
  if (boardId == null) {
    res.status(statusCode.userSideError).json({
      message: " data missing-bId",
    });
    return;
  }
  const orgId = req.orgId;
  try {
    const findBoard = await prisma.board.findFirst({
      where: {
        orgId: orgId,
        id: boardId,
      },
      select: { id: true },
    });
    if (!findBoard) {
      res.status(statusCode.userSideError).json({
        message: "Board is not exist",
      });
      return;
    }
    req.boardId = boardId;
    next();
  } catch (err) {
    console.log(err);
  }
};
