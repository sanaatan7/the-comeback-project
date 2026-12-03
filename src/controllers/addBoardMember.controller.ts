import type { Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import { statusCode } from "../../types/enums/statusCode";

export const addBoardMember = async (req: Request, res: Response) => {
  const adminId = req.userId;
  const memberId = req.memberId;
  if (adminId == null || memberId == null) {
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
    const theBoard = await prisma.board.findUnique({
      where: {
        id: boardId,
      },
    });
    if (!theBoard) {
      res.status(statusCode.userSideError).json({
        message: "Invalid board",
      });
      return;
    }
    const isOrgMember = await prisma.organizationMember.findUnique({
      where: {
        orgMember_organizationId: {
          orgMember: memberId,
          organizationId: theBoard?.orgId,
        },
      },
    });
    if (!isOrgMember) {
      return res.status(statusCode.userSideError).json({
        message: "Member is not member of board organization",
      });
    }
    const isAdmin = await prisma.organization.findUnique({
      where: {
        id: theBoard?.orgId,
        admin: adminId,
      },
    });
    if (!isAdmin) {
      res.status(statusCode.userSideError).json({
        message: "User has no permisssion",
      });
      return;
    }
    const isMember = await prisma.boardMember.findFirst({
      where: {
        boardId: boardId,
        boardMember: memberId,
      },
    });
    if (isMember) {
      res.status(statusCode.userSideError).json({
        message: "Member already exists in board",
      });
      return;
    }
    await prisma.boardMember.create({
      data: {
        boardId: boardId,
        boardMember: memberId,
      },
    });
    res.status(statusCode.success).json({
      message: "Member added to the board",
    });
  } catch (error) {
    console.log(error);
  }
};
