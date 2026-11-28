import { connection } from "next/server";
import { auth, signIn, signOut } from "@/auth";
import { Button } from "@/components/ui/button";

export async function AuthButton() {
  await connection();
  if (!process.env.DATABASE_URL) return null;
  const session = await auth();
  return session?.user ? (
    <form
      action={async () => {
        "use server";
        await signOut();
      }}
      className="flex items-center gap-2"
    >
      <span className="text-sm">{session.user.name ?? session.user.email}</span>
      <Button variant="outline" size="sm" type="submit">
        Sign out
      </Button>
    </form>
  ) : (
    <form
      action={async () => {
        "use server";
        await signIn("github");
      }}
    >
      <Button size="sm" type="submit">
        Sign in with GitHub
      </Button>
    </form>
  );
}
