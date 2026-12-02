import type { Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import { statusCode } from "../../types/enums/statusCode";

export const removeBoard = async (req: Request, res: Response) => {
  const board = req.boardId;
  if (board == null) {
    throw new Error("missing data from middleware");
  }
  try {
    await prisma.board.delete({
      where: {
        id: board,
      },
    });
    res.status(statusCode.success).json({
      message: "Board deleted successfully",
    });
  } catch (error) {
    console.log(error);
  }
};
