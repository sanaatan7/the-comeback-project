import type { NextFunction, Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import { statusCode } from "../../types/enums/statusCode";

export const verifyAdmin = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const orgId = req.orgId;
  const userId = req.userId;
  if (userId == null || orgId == null) {
    res.status(statusCode.userSideError).json({
      message: " missing data - verify admin",
    });
    return;
  }
  const isAdmin = await prisma.organization.findFirst({
    where: {
      id: orgId,
      admin: userId,
    },
  });
  if (isAdmin == null) {
    res.status(statusCode.userSideError).json({
      message: "U are not Org admin. Sorry!",
    });
    return;
  }
  if (isAdmin) {
    req.isAdmin = true;
  } else {
    req.isAdmin = false;
  }
  next();
  return;
};
