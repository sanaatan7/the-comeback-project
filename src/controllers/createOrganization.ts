import type { Request, Response } from "express";
import z from "zod";
import { prisma } from "../../lib/prisma";
import { statusCode } from "../../types/enums/statusCode";

const createOrganizationSchema = z.object({
  name: z.string().min(7),
});

export const createOrganization = async (req: Request, res: Response) => {
  const userId = req.userId;
  if (!userId) {
    throw new Error("userId missing");
  }
  const { data, success, error } = createOrganizationSchema.safeParse(req.body);
  if (!success) {
    res.status(statusCode.userSideError).json({
      error,
    });
    return;
  }
  const orgName = data.name;
  try {
    const orgExist = await prisma.organization.findFirst({
      where: {
        name: orgName,
      },
    });
    if (orgExist) {
      res.status(statusCode.userSideError).json({
        message: "Organization alrady exists",
      });
      return;
    }
  } catch (error) {
    res.status(statusCode.error).json({
      error,
    });
  }

  try {
    await prisma.organization.create({
      data: {
        name: orgName,
        admin: userId,
        members: {
          create: {
            orgMember: userId,
          },
        },
      },
    });
    res.status(statusCode.success).json({
      message: "Organization created successfully",
    });
  } catch (error) {
    res.status(statusCode.error).json({
      error,
    });
  }
};
