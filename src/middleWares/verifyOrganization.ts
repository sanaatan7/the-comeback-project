import type { NextFunction, Request, Response } from "express";
import { statusCode } from "../../types/enums/statusCode";
import { prisma } from "../../lib/prisma";

export const verifyOrganization = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const orgId = Number(req.params.orgId);
  if (!orgId) {
    res.status(statusCode.userSideError).json({
      message: "Organization id is missing",
    });
    return;
  }
  try {
    const findOrg = await prisma.organization.findUnique({
      where: {
        id: orgId,
      },
    });
    if (!findOrg) {
      res.status(statusCode.userSideError).json({
        message: "Organization is not exist",
      });
      return;
    }
    req.orgId = findOrg.id;
    next();
  } catch (err) {
    console.log(err);
  }
};
