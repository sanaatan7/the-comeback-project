import type { Request, Response } from "express";
import { statusCode } from "../../types/enums/statusCode";
import { prisma } from "../../lib/prisma";

export const addMember = async (req: Request, res: Response) => {
  const memberId = req.memberId;
  const orgId = req.orgId;
  const isMember = req.isMember;
  if (memberId == null || orgId == null || isMember == undefined) {
    throw new Error("Data missing from middleware");
  }
  if (isMember) {
    res.status(statusCode.userSideError).json({
      message: "Already in member",
    });
    return;
  }
  try {
    await prisma.organizationMember.create({
      data: {
        organizationId: orgId,
        orgMember: memberId,
      },
    });
    res.status(statusCode.success).json({
      message: "Memeber is added to organization",
    });
  } catch (error) {
    res.status(statusCode.error).json({
      error,
    });
  }
};
