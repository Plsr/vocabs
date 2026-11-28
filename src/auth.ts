import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import { getDb } from "@/db/client";
import { accounts, users } from "@/db/schema";

// Lazy config: touch the DB only at request time, and only when it is configured.
export const { handlers, auth, signIn, signOut } = NextAuth(() => ({
  ...(process.env.DATABASE_URL
    ? { adapter: DrizzleAdapter(getDb(), { usersTable: users, accountsTable: accounts }) }
    : {}),
  providers: [GitHub],
  session: { strategy: "jwt" },
  callbacks: {
    // Expose the DB user id on the session.
    jwt: ({ token, user }) => ({ ...token, id: user?.id ?? token.id }),
    session: ({ session, token }) => {
      if (token.id) session.user.id = token.id as string;
      return session;
    },
  },
}));
