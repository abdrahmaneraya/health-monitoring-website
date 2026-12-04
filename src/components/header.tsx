import { Button } from "@/components/ui/button";
import { getServerSession } from "@fullauth/next/helpers";
import { Activity } from "lucide-react";
import Link from "next/link";
import { UserDropdown } from "./UserDropdown";

export async function Header() {
  const session = await getServerSession(process.env.FULLAUTH_SECRET!);

  return (
    <header className="border-border bg-background/95 supports-backdrop-filter:bg-background/60 sticky top-0 z-50 border-b backdrop-blur">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary rounded-lg p-1.5">
              <Activity className="text-primary-foreground h-5 w-5" />
            </div>
            <span className="text-xl font-semibold tracking-tight">
              VitalTrack
            </span>
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            <Link
              href="/"
              className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
            >
              Home
            </Link>

            <Link
              href="#features"
              className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
            >
              Features
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {session ? (
              <UserDropdown />
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild>
                  <Link href="/login">Sign In</Link>
                </Button>
                <Button size="sm" asChild className="hidden sm:flex">
                  <Link href="/signup">Get Started</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
