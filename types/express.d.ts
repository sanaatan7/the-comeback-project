declare global {
  namespace Express {
    interface Request {
      token?: string;
      userId?: number;
      memberId?: number;
      orgId?: number;
      isMember?: Boolean;
      isAdmin?: Boolean;
      orgName?: string;
      boardId?: number;
      adminOfBoard?: number;
    }
  }
}
export {};
