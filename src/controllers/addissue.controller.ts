import type { Request, Response } from "express";
import { statusCode } from "../../types/enums/statusCode";
import { prisma } from "../../lib/prisma";
import z from "zod";

const createIssueSchema = z.object({
  details: z.string().min(10),
});

export const addIssue = async (req: Request, res: Response) => {
  const { boardId, orgId } = req.params;
  const { data, success, error } = createIssueSchema.safeParse(req.body);
  if (!success) {
    return res.status(statusCode.userSideError).json({
      error,
    });
  }
  const issueDetails = data.details.toLowerCase();
  if (!boardId || !orgId) {
    return res.status(statusCode.userSideError).json({
      message: "invalid boardId",
    });
  }
  try {
    const findBoard = await prisma.board.findFirst({
      where: {
        orgId: Number(orgId),
        id: Number(boardId),
      },
    });
    if (!findBoard) {
      return res.status(statusCode.userSideError).json({
        message: "Invalid board",
      });
    }
    const dupIssue = await prisma.issue.findFirst({
      where: {
        details: issueDetails,
        boardId: Number(boardId),
      },
    });
    if (dupIssue) {
      return res.status(statusCode.userSideError).json({
        message: "resolve the isuue - already present",
      });
    }
    await prisma.issue.create({
      data: {
        boardId: Number(boardId),
        details: issueDetails,
      },
    });
    res.status(statusCode.success).json({
      message: "Issue created successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(statusCode.error).json({
      message: "Internal error",
    });
  }
};
