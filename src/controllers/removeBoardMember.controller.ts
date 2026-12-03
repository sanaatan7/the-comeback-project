import type { Request, Response } from "express";
import { statusCode } from "../../types/enums/statusCode";
import { prisma } from "../../lib/prisma";

export const removeBoardMember = async (req: Request, res: Response) => {
  const memberId = req.memberId;
  if ( memberId == null) {
    console.log("middleware data missing");
    return;
  }
  const boardId = Number(req.params.boardId);
  if (boardId == null) {
    res.status(statusCode.userSideError).json({
      message: "Invalid or missing data ",
    });
    return;
  }
  try {
    
    await prisma.boardMember.delete({
      where: {
        boardId_boardMember: {
          boardId: boardId,
          boardMember: memberId,
        },
      },
    });
    res.status(statusCode.success).json({
      message: "Board member is removed",
    });
  } catch (error) {
    res.status(statusCode.error).json({
      message: "unexpected error",
    });
    console.log(error);
  }
};
