import { authTodelMember } from "./authToDeleteMember";
import { boardOfOrg } from "./boardOfOrg";
import { findBoard } from "./findBoard";
import { findOrgByName } from "./findOrgUsingName";
import { memberOfBoard } from "./isMemberOfBoard";
import { verifyAdmin } from "./verifyAdmin";
import { verifyMember } from "./verifyMember";
import { verifyOrganization } from "./verifyOrganization";
import { verifyToken } from "./verifyToken";
import { verifyUser } from "./verifyUser";
import { verifyUserFromName } from "./verifyUserfromName";

export const indexMiddleware = {
  verifyToken,
  verifyUser,
  verifyAdmin,
  verifyUserFromName,
  verifyMember,
  verifyOrganization,
  findBoard,
  findOrgByName,
  boardOfOrg,
  authTodelMember,
  memberOfBoard,
};
