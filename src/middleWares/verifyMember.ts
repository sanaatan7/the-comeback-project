import type { NextFunction, Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import { statusCode } from "../../types/enums/statusCode";

export const verifyMember = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const memberId = req.memberId;
  const orgId = req.orgId;
  if (!memberId || !orgId) {
    res.status(statusCode.userSideError).json({
      message: "Internal Error",
    });
    return;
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
