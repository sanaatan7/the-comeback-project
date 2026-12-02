import type { Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import { statusCode } from "../../types/enums/statusCode";

export const allOrganizations = async (req: Request, res: Response) => {
  const memberId = req.userId;
  try {
    const allOrg = await prisma.organization.findMany({
      where: {
        members: {
          some: {
            orgMember: memberId,
          },
        },
      },
    });
    console.log(allOrg);
    res.status(statusCode.success).json({
      message: "Success",
      allOrg,
    });
  } catch (err) {
    res.status(statusCode.userSideError).json({
      message: "databse error",
    });
    console.log(err);
  }
};
