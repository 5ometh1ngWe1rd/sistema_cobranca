import CredentialsProvider from "next-auth/providers/credentials";
import AzureADProvider from "next-auth/providers/azure-ad";
import GoogleProvider from "next-auth/providers/google";
import { getServerSession, NextAuthOptions } from "next-auth";
import { signInFormSchema } from "@/lib/validation/auth";
import { findUserByEmail } from "../data/user.data";
import { Role } from "@prisma/client";
import { compare } from "bcryptjs";
import prisma from "../prisma/prisma";
import { redirect } from "next/navigation";

export const authOptions: NextAuthOptions = {
  //adapter: PrismaAdapter(prisma),
  secret: process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET,
  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60, //7 days
  },
  pages: {
    signIn: "/ptBr/signin",
    signOut: "/ptBr/signin",
    error: "/ptBr/signin",
  },
  callbacks: {
    async signIn(params) {
      return true;
    },
    async session({ session, token }) {
      if (!token.user?.id) {
        session.isUserValid = false;
        return session;
      }

      const user = await prisma.user.findUnique({
        where: { id: token.user.id },
        select: { name: true, email: true, imageUrl: true },
      });
      if (!user) {
        session.isUserValid = false;
        return session;
      }

      session.user = {
        ...token.user,
        name: user.name,
        email: user.email,
        image: user.imageUrl,
      };

      const currentOrgId = session?.user.roles.at(0)?.enterpriseId;
      const isUserAdmin = session.user.roles.some(
        ({ role, enterpriseId }) => role === Role.ADMIN && enterpriseId === currentOrgId
      );

      session.currentOrgId = currentOrgId!;
      session.isUserAdmin = isUserAdmin;
      session.isUserValid = true;
      return session;
    },
    async jwt(params) {
      if (params.account) params.token.user = params.user;

      return params.token;
    },
  },
  // events: {
  //   async signIn(message) { /* on successful sign in */ },
  //   async signOut(message) { /* on signout */ },
  //   async createUser(message) { /* user created */ },
  //   async updateUser(message) { /* user updated - e.g. their email was verified */ },
  //   async linkAccount(message) { /* account (e.g. Twitter) linked to a user */ },
  //   async session(message) { /* session is active */ },
  // },
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: { email: {}, password: {} },
      async authorize(unknownCredentials) {
        try {
          const { email, password } = await signInFormSchema.extractData(unknownCredentials);
          const user = await findUserByEmail(email);

          if (!user || !user.password || !(await compare(password, user.password))) return null;

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            roles: user.userRoles,
            image: user.imageUrl,
          };
        } catch (error) {
          return null;
        }
      },
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
    AzureADProvider({
      tenantId: process.env.AZURE_AD_B2C_TENANT_NAME,
      clientId: process.env.AZURE_AD_B2C_CLIENT_ID as string,
      clientSecret: process.env.AZURE_AD_B2C_CLIENT_SECRET as string,
    }),
  ],
};

export const getServerAuthSession = async (language = "ptBr") => {
  const session = await getServerSession(authOptions);
  if (!session || !session.isUserValid) redirect(`/${language}/signin`);
  return session;
};
