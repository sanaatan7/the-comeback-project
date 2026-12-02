import type { NextFunction, Request, Response } from "express";
import { prisma } from "../../lib/prisma";

export const verifyMember = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const memberId = req.memberId||req.userId;
  const orgId = req.orgId;
  console.log(memberId, orgId)
  if (!memberId || !orgId) {
    throw new Error("Data Misssing in middleWare");
  }

  try {
    const isMember = await prisma.organizationMember.findUnique({
      where: {
        orgMember_organizationId: {
          orgMember: memberId,
          organizationId: orgId,
        },
      },
    });
    if (isMember) {
      req.isMember = true;
    } else {
      req.isMember = false;
    }
    next();
  } catch (error) {
    console.log(error);
  }
};
