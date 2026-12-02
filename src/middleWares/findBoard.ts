import type { NextFunction, Request, Response } from "express";
import z from "zod";
import { statusCode } from "../../types/enums/statusCode";
import { prisma } from "../../lib/prisma";

export const createBoardSchema = z.object({
  boardName: z.string().min(7),
});

export const findBoard = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { data, success, error } = createBoardSchema.safeParse(req.body);
  if (!success) {
    res.status(statusCode.userSideError).json({
      message: "Invalid data format",
    });
    return;
  }
  const boardName = data.boardName;
  const orgId = req.orgId;
  try {
    const findBoard = await prisma.board.findFirst({
      where: {
        orgId: orgId,
        title: boardName,
      },
    });
    if (findBoard) {
      res.status(statusCode.userSideError).json({
        message: "Board already existed",
      });
      return;
    }
    next();
  } catch (err) {
    throw new Error(err.message);
  }
};
