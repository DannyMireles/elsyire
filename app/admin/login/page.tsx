import { login } from "@/lib/actions";
import { site } from "@/lib/site";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { error, next } = await searchParams;

  return (
    <div className="flex min-h-dvh items-center justify-center px-5">
      <div className="w-full max-w-sm">
        <div className="text-center">
          <span className="font-hand text-4xl text-berry">{site.brand}</span>
          <p className="eyebrow mt-3">Studio access</p>
        </div>

        <form action={login} className="mt-10 space-y-6">
          <input type="hidden" name="next" value={next ?? "/admin"} />
          <label className="block border-b border-ink/20 transition-colors focus-within:border-berry">
            <span className="eyebrow mb-3 block">Password</span>
            <input
              type="password"
              name="password"
              autoFocus
              required
              className="w-full bg-transparent pb-2 text-lg text-ink outline-none"
              placeholder="••••••••"
            />
          </label>

          {error && <p className="text-sm text-berry-deep">That password didn&apos;t match. Try again.</p>}

          <button
            type="submit"
            className="w-full rounded-full bg-ink px-6 py-3.5 text-sm text-paper transition-colors hover:bg-berry-deep"
          >
            Enter the studio
          </button>
        </form>

        <p className="mt-8 text-center text-xs text-ink-faint">
          Set your password with <code>ADMIN_PASSWORD</code> in .env.local
        </p>
      </div>
    </div>
  );
}
