import type { Request, Response } from "express";

export const createBoard = async (req: Request, res: Response) => {
  const orgId = req.orgId
  const userId = req.userId
  try {
    
  } catch (err) {
    throw new Error("Db error")
  }
}