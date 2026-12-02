import type { NextFunction, Request, Response } from "express";
import z from "zod";
import { statusCode } from "../../types/enums/statusCode";
import { prisma } from "../../lib/prisma";

export const createOrganizationSchema = z.object({
  name: z.string().min(7),
  orgName: z.string(),
});

export const findOrgByName = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { data, success, error } = createOrganizationSchema.safeParse(req.body);
  if (!success) {
    res.status(statusCode.userSideError).json({
      message: "Invalid data format",
      error,
    });
    return;
  }
  try {
    const getOrg = await prisma.organization.findFirst({
      where: {
        name: data.orgName,
      },
    });
    if (getOrg) {
      res.status(statusCode.userSideError).json({
        message: "Organization name already taken",
      });
      return;
    }
    req.orgName = data.orgName;
    next();
  } catch (err) {
    console.log(err);
  }
};
