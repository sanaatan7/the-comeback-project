import type { Request, Response } from "express";
import { statusCode } from "../../types/enums/statusCode";
import z from "zod";
import { prisma } from "../../lib/prisma";

export const getAllBoards = async (req: Request, res: Response) => {
  const userId = req.userId;
  if (!userId) return;
  const orgId = Number(req.params.orgId);
  if (!orgId) {
    res.status(statusCode.userSideError).json({
      message: "Invalid data input",
    });
    return;
  }
  const findOrg = await prisma.organization.findUnique({
    where: {
      id: orgId,
    },
  });
  if (!findOrg) {
    res.status(statusCode.userSideError).json({
      message: "Org is not valid",
    });
    return;
  }
  const isMember = await prisma.organizationMember.findUnique({
    where: {
      orgMember_organizationId: {
        orgMember: userId,
        organizationId: findOrg.id,
      },
    },
  });
  if (!isMember) {
    res.status(statusCode.userSideError).json({
      message: "U are not member/admin of this org",
    });
    return;
  }
  try {
    const boards = await prisma.board.findMany({
      where: {
        orgId: orgId,
      },
    });
    res.status(statusCode.success).json({
      boards,
    });
  } catch (err) {
    res.status(statusCode.error).json({
      message: "Internal Error occur",
    });
  }
};
