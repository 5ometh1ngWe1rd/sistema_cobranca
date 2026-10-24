import { getServerSession, NextAuthOptions, User } from "next-auth";
import { UserRole } from "@prisma/client";

declare module "next-auth" {
  interface User {
    id: string;
    email: string;
    name: string;
    roles: UserRole[];
    image: string | null;
  }

  interface Session {
    accessToken?: string;
    user: User;
    isUserAdmin: boolean;
    isUserValid: boolean;
    currentOrgId: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accessToken?: string;
    user: User;
  }
}
