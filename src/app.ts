import express from "express";
import { authRouter } from "./routers/auth.routers";
import { orgRouter } from "./routers/organization.router";
import boardRouter from "./routers/board.router";

export const app = express();
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/organization", orgRouter);
app.use("/api/board", boardRouter);
