import { Router } from "express";
import { indexController } from "../controllers/index.controller";
export const authRouter = Router();

authRouter.post("/signup", indexController.signup);
authRouter.post("/signin", indexController.signin);
