import { signIn, signInWithProvider } from "@/utlis/db/servicefirebase";
import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import GoogleProvider from "next-auth/providers/google";
import GithubProvider from "next-auth/providers/github";

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,

  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user: any = await signIn(credentials.email);

        if (user) {
          const isPasswordValid = await bcrypt.compare(
            credentials.password,
            user.password
          );

          if (isPasswordValid) {
            return {
              id: user.id,
              email: user.email,
              fullname: user.fullname,
              role: user.role || "member",
            };
          }
        }

        return null;
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),

    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID || "",
      clientSecret: process.env.GITHUB_CLIENT_SECRET || "",
    }),
  ],

  callbacks: {
    async jwt({ token, account, profile, user }: any) {

      // =========================
      // CREDENTIALS LOGIN
      // =========================
      if (account?.provider === "credentials" && user) {
        token.email = user.email;
        token.fullname = user.fullname;
        token.role = user.role || "member";
      }

      // =========================
      // GOOGLE LOGIN (FIX ROLE EDITOR)
      // =========================
      if (account?.provider === "google") {
        const data = {
          fullname: profile.name,
          email: profile.email,
          image: profile.picture || profile?.image || null,
          type: account.provider,
        };

        await signInWithProvider(data, (result: any) => {
          if (result.status) {

            const email = result.data.email;
            const role = result.data.role || "member";

            token.fullname = result.data.fullname;
            token.email = email;
            token.image = result.data.image || profile?.image || null;
            token.type = result.data.type;

            token.role = role;
          }
        });
      }

      // =========================
      // GITHUB LOGIN
      // =========================
      if (account?.provider === "github") {
        const data = {
          fullname: profile?.name || profile?.login,
          email: profile?.email,
          image: profile?.avatar_url,
          type: account.provider,
        };

        await signInWithProvider(data, (result: any) => {
          if (result.status) {

            const email = result.data.email;
            const role = result.data.role || "member";

            token.fullname = result.data.fullname;
            token.email = email;
            token.image = result.data.image || profile?.avatar_url || null;
            token.type = result.data.type;

            token.role = role;
          }
        });
      }

      return token;
    },

    async session({ session, token }: any) {

      if (token) {
        session.user.email = token.email;
      }

      if (token.fullname) {
        session.user.fullname = token.fullname;
      }

      if (token.image) {
        session.user.image = token.image;
      }

      session.user.role = token.role || "member";

      if (token.type) {
        session.user.type = token.type;
      }

      return session;
    },
  },
};

export default NextAuth(authOptions);