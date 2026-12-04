import type { Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import { statusCode } from "../../types/enums/statusCode";
import z from "zod";

export const createBoardSchema = z.object({
  boardName: z.string().min(7),
});
export const createBoard = async (req: Request, res: Response) => {
  const { data, success, error } = createBoardSchema.safeParse(req.body);
  if (!success) {
    res.status(statusCode.userSideError).json({
      message: "Invalid data format",
      error,
    });
    return;
  }
  const orgId = req.orgId;
  const adminId = req.userId;
  if (orgId == null || adminId == null) {
    return;
  }
  const boardName = data.boardName;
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
  } catch (err) {
    console.log(err);
  }
  try {
    const theBoard = await prisma.board.create({
      data: {
        title: data.boardName,
        orgId: orgId,
      },
    });
    await prisma.boardMember.create({
      data: {
        boardMember: adminId,
        boardId: theBoard.id,
      },
    });
    res.status(statusCode.success).json({
      message: "Board is created.",
    });
  } catch (err) {
    throw new Error("Db error");
  }
};
