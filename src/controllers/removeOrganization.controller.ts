import type { Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import { statusCode } from "../../types/enums/statusCode";

export const removeOrganization = async (req: Request, res: Response) => {
  const orgId = req.orgId;
  try {
    await prisma.organization.delete({
      where: {
        id: orgId,
      },
    });
    res.status(statusCode.success).json({
      message: "Organization deleted successfully",
    });
  } catch (eeror) {
    console.log(eeror);
  }
};
