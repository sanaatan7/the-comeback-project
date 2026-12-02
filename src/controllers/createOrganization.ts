import type { Request, Response } from "express";
import z from "zod";
import { prisma } from "../../lib/prisma";
import { statusCode } from "../../types/enums/statusCode";

export const createOrganization = async (req: Request, res: Response) => {
  const orgName = req.orgName;
  const userId = req.userId;
  if (orgName == null || userId == null) {
    throw new Error("create-Org->backend flaw");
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
