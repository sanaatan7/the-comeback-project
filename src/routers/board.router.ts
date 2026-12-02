import { Router } from "express";
import { indexMiddleware } from "../middleWares/index.middleware";
import { indexController } from "../controllers/index.controller";
const boardRouter = Router();

export default boardRouter;
boardRouter.post(
  "/create-board/:orgId",
  indexMiddleware.verifyToken,
  indexMiddleware.verifyUser,
  indexMiddleware.verifyOrganization,
  indexMiddleware.verifyAdmin,
  indexController.createBoard,
);

boardRouter.post(
  "/remove-board/:orgId/:boardId",
  indexMiddleware.verifyToken,
  indexMiddleware.verifyUser,
  indexMiddleware.verifyOrganization,
  indexMiddleware.verifyAdmin,
  indexMiddleware.findBoard,
  indexController.removeBoard,
);
