import { getServerSession } from "next-auth";
import { authOptions } from "./options";
import KnownError from "../error/known-error";

export const getValidatedSession = async () => {
  const session = await getServerSession(authOptions);
  if (!session) throw new KnownError(401, "login");
  return session;
};
