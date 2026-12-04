import type { Request, Response } from "express";
import { statusCode } from "../../types/enums/statusCode";
import { prisma } from "../../lib/prisma";
export const removeIssue = async (req: Request, res: Response) => {
  const { orgId, boardId, issueId } = req.params;
  if (!orgId || !boardId || !issueId) {
    return res.status(statusCode.userSideError).json({
      message: "Invalid orgId, boardId, or issueId",
    });
  }
  try {
    const findIssue = await prisma.issue.findFirst({
      where: {
        id: Number(issueId),
        boardId: Number(boardId),
      },
    });
    if (!findIssue) {
      return res.status(statusCode.userSideError).json({
        message: "Issue not found",
      });
    }
    await prisma.issue.delete({
      where: { id: Number(issueId) },
    });
    res.status(statusCode.success).json({
      message: "Issue removed successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(statusCode.error).json({
      message: "Internal error",
    });
  }
};
