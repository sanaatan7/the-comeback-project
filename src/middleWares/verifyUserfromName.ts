import type { NextFunction, Request, Response } from "express";
import { statusCode } from "../../types/enums/statusCode";
import { prisma } from "../../lib/prisma";

export const verifyUserFromName = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const user: string = String(req.params.memberName).toLowerCase();
  if (!user) {
    res.status(statusCode.userSideError).json({
      message: "memberName is missing",
    });
    return;
  }
  try {
    const findUser = await prisma.user.findFirst({
      where: {
        username: user,
      },
    });
    if (!findUser) {
      res.status(statusCode.userSideError).json({
        message: "userName & userid is not exist",
      });
      return;
    }
    req.memberId = findUser.id;
    next();
  } catch (error) {
    console.log(error);
  }
};
