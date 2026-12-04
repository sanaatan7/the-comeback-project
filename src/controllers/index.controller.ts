import { addBoardMember } from "./addBoardMember.controller";
import { addIssue } from "./addissue.controller";
import { addMember } from "./addMember.controller";
import { allOrganizations } from "./allOrganizations";
import { createBoard } from "./createBoard.controller";
import { createOrganization } from "./createOrganization";
import { getAllBoards } from "./getAllBoards.controller";
import { removeBoard } from "./removeBoard.controller";
import { removeBoardMember } from "./removeBoardMember.controller";
import { removeMember } from "./removeMember.controller";
import { removeOrganization } from "./removeOrganization.controller";
import { signin } from "./signin.controller";
import { signup } from "./signup.controller";
import { removeIssue } from "./removeIssue.controller";
export const indexController = {
  signup,
  signin,
  createOrganization,
  addMember,
  removeMember,
  removeOrganization,
  allOrganizations,
  createBoard,
  removeBoard,
  addBoardMember,
  removeBoardMember,
  getAllBoards,
  addIssue,
  removeIssue,
};
