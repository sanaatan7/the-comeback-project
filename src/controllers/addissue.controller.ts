import type { Request, Response } from "express";
import { statusCode } from "../../types/enums/statusCode";
import { prisma } from "../../lib/prisma";

export const addIssue = async (req: Request, res: Response) => {
  const { boardId, orgId } = req.params;
  if (!boardId || !orgId) {
    return res.status(statusCode.userSideError).json({
      message: "invalid boardId",
    });
  }
  try {
    
    const findBoard = await prisma.board.findUnique({
      where: {
        orgId: Number(orgId),
        id: Number(boardId),
      },
    });
    if (!findBoard) {
      res.status(statusCode.userSideError).json({
        message:"Invalid "
      })
    }
  } catch (err) {
    console.log(err);
    res.status(statusCode.error).json({
      message: "Internal error",
    });
  }
};
