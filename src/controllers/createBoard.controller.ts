import type { Request, Response } from "express";
import { prisma } from "../../lib/prisma";
import { createBoardSchema } from "../middleWares/findBoard";
import { statusCode } from "../../types/enums/statusCode";

export const createBoard = async (req: Request, res: Response) => {
  const { data, success, error } = createBoardSchema.safeParse(req.body);
  if (!success) {
    res.status(statusCode.userSideError).json({
      message: "Org data is invalid",
      error,
    });
    return;
  }
  const orgId = req.orgId;
  if (orgId == null) {
    return;
  }
  try {
    await prisma.board.create({
      data: {
        title: data.boardName,
        orgId: orgId,
      },
    });
    res.status(statusCode.success).json({
      message: "Board is created.",
    });
  } catch (err) {
    throw new Error("Db error");
  }
};
