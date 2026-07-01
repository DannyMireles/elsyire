import Link from "next/link";

import { logout } from "@/lib/actions";
import { site } from "@/lib/site";

/** Top bar for the authenticated studio pages (not the login screen). */
export default function AdminHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4">
        <Link href="/admin" className="flex items-baseline gap-2">
          <span className="font-hand text-2xl text-berry">{site.brand}</span>
          <span className="eyebrow">studio</span>
        </Link>
        <nav className="flex items-center gap-5 text-sm">
          <Link href="/admin" className="link-underline text-ink-soft hover:text-ink">
            Pieces
          </Link>
          <Link href="/admin/settings" className="link-underline text-ink-soft hover:text-ink">
            Settings
          </Link>
          <Link href="/" className="link-underline text-ink-soft hover:text-ink">
            View site ↗
          </Link>
          <form action={logout}>
            <button type="submit" className="text-ink-soft transition-colors hover:text-berry-deep">
              Log out
            </button>
          </form>
        </nav>
      </div>
    </header>
  );
}
