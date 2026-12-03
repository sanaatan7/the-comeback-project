import type { NextFunction, Request, Response } from "express";
import { statusCode } from "../../types/enums/statusCode";
import { prisma } from "../../lib/prisma";

export const memberOfBoard = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const memberId = req.memberId;
  const boardId = Number(req.params.boardId);
  if (!memberId) {
    res.status(statusCode.userSideError).json({
      message: "Internal error",
    });
    return;
  }
  const isMember = await prisma.boardMember.findFirst({
    where: {
      boardId,
      boardMember: memberId,
    },
  });
  if (!isMember) {
    res.status(statusCode.userSideError).json({
      message: "User is not member of the board.",
    });
    return;
  }
  next();
};
