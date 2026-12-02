import { addMember } from "./addMember.controller";
import { allOrganizations } from "./allOrganizations";
import { createOrganization } from "./createOrganization";
import { removeMember } from "./removeMember.controller";
import { removeOrganization } from "./removeOrganization.controller";
import { signin } from "./signin.controller";
import { signup } from "./signup.controller";
export const indexController = {
  signup,
  signin,
  createOrganization,
  addMember,
  removeMember,
  removeOrganization,
  allOrganizations,
};
