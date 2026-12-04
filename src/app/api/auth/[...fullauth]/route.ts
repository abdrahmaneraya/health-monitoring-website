import {
  CredentialError,
  InternaError,
  type AuthOptions,
} from "@fullauth/core";
import { NextHandler } from "@fullauth/next";
import { CredentialsProvider } from "@fullauth/core/providers";
import { db } from "@/server/db";

export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { type: "text", placeholder: "Email" },
        password: {
          type: "password",
          placeholder: "Password",
        },
      },
      async signIn(credentials) {
        try {
          const auth = await db.authentication.findUnique({
            where: {
              email: credentials.email,
            },
          });
          if (!auth) {
            throw new InternaError("No user found");
          }
          if (auth.password === credentials.password) {
            const user = await db.user.findFirst({
              where: {
                email: credentials.email,
              },
            });
            return {
              email: credentials.email,
              id: user?.id,
              username: user?.username,
              name: "test",
            };
          }
          return {
            email: credentials.email,
            id: "test1",
            name: "test",
          };
        } catch (error: any) {
          console.log(error);
          throw error;
        }
      },
    }),
  ],

  // add the secret to encrypt the session
  secret: process.env.FULLAUTH_SECRET!,

  callbacks: {
    async token({ token, updates, trigger, user, auth, platform }) {
      // Initial sign in
      if (auth?.providerType === "credentials" && user?.email) {
        const dbUser = await db.user.findFirst({
          where: {
            email: user.email,
          },
        });

        if (!dbUser) {
          throw new InternaError("No user");
        }
        token = {
          ...token,
          user: {
            id: dbUser.id,
            email: dbUser.email,
            username: dbUser.username,
          },
        };
      }

      // Return previous token if the access token has not expired yet
      return token;
    },
  },
};

const handler = NextHandler(authOptions);
export { handler as GET, handler as POST };
