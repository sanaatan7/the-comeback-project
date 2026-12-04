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

boardRouter.post(
  "/add-member/:memberName/:boardId",
  indexMiddleware.verifyToken,
  indexMiddleware.verifyUser,
  indexMiddleware.verifyUserFromName,
  indexController.addBoardMember,
);
boardRouter.post(
  "/remove-member/:memberName/:boardId",
  indexMiddleware.verifyToken,
  indexMiddleware.verifyUser,
  indexMiddleware.verifyUserFromName,
  indexMiddleware.boardOfOrg,
  indexMiddleware.authTodelMember,
  indexMiddleware.memberOfBoard,
  indexController.removeBoardMember,
);

boardRouter.get(
  "/all-board/:orgId",
  indexMiddleware.verifyToken,
  indexMiddleware.verifyUser,
  indexMiddleware.verifyOrganization,
  indexController.getAllBoards,
);

boardRouter.post(
  "/add-issue/:orgId/:boardId",
  indexMiddleware.verifyToken,
  indexMiddleware.verifyUser,
  indexMiddleware.verifyOrganization,
  indexMiddleware.verifyAdmin,
  indexMiddleware.findBoard,
  indexController.addIssue,
);

boardRouter.post(
  "/remove-issue/:orgId/:boardId/:issueId",
  indexMiddleware.verifyToken,
  indexMiddleware.verifyUser,
  indexMiddleware.verifyOrganization,
  indexMiddleware.verifyAdmin,
  indexMiddleware.findBoard,
  indexController.removeIssue,
);