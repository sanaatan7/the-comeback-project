import { Router } from "express";
import { indexMiddleware } from "../middleWares/index.middleware";
import { indexController } from "../controllers/index.controller";
export const orgRouter = Router();

orgRouter.post(
  "/create-organization",
  indexMiddleware.verifyToken,
  indexMiddleware.verifyUser,
  indexController.createOrganization,
);
orgRouter.post(
  "/remove-organization/:orgId",
  indexMiddleware.verifyToken,
  indexMiddleware.verifyUser,
  indexMiddleware.verifyOrganization,
  indexMiddleware.verifyAdmin,
  indexController.removeOrganization,
);
orgRouter.get(
  "/allOrganization",
  indexMiddleware.verifyToken,
  indexMiddleware.verifyUser,
  indexController.allOrganizations,
);

orgRouter.post(
  "/add-member/:memberName/:orgId",
  indexMiddleware.verifyToken,
  indexMiddleware.verifyUser,
  indexMiddleware.verifyOrganization,
  indexMiddleware.verifyAdmin,
  indexMiddleware.verifyUserFromName,
  indexMiddleware.verifyMember,
  indexController.addMember,
);

orgRouter.post(
  "/remove-member/:memberName/:orgId",
  indexMiddleware.verifyToken,
  indexMiddleware.verifyUser,
  indexMiddleware.verifyOrganization,
  indexMiddleware.verifyAdmin,
  indexMiddleware.verifyUserFromName,
  indexMiddleware.verifyMember,
  indexController.removeMember,
);

orgRouter.post(
  "/create-board/:orgId",
  indexMiddleware.verifyToken,
  indexMiddleware.verifyUser,
  indexMiddleware.verifyOrganization,
  indexMiddleware.verifyAdmin,
);
