import Link from "next/link";
import { adminLogin } from "@/lib/actions";

export default function AdminLogin({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  return (
    <main className="flex min-h-screen flex-col bg-slate-900 px-6 pb-10 pt-20 text-white">
      <Link href="/" className="text-xs text-slate-400">
        ← Back to site
      </Link>

      <div className="mt-12">
        <div className="text-xs uppercase tracking-widest text-slate-400">
          Bloom Spa
        </div>
        <h1 className="mt-2 text-3xl font-bold">Staff sign-in</h1>
        <p className="mt-2 text-sm text-slate-400">
          Enter the admin password to manage today&apos;s bookings.
        </p>
      </div>

      <form action={adminLogin} className="mt-10 flex flex-col gap-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-300">Password</span>
          <input
            name="password"
            type="password"
            required
            placeholder="••••"
            className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-base text-white outline-none placeholder:text-slate-500 focus:border-brand-400"
          />
        </label>

        {searchParams.error && (
          <div className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-300">
            Wrong password. Try again.
          </div>
        )}

        <button
          type="submit"
          className="mt-2 rounded-2xl bg-brand-500 py-4 text-base font-semibold text-white shadow-lg shadow-brand-600/30"
        >
          Sign in
        </button>

        <div className="rounded-xl bg-slate-800/50 px-4 py-3 text-xs text-slate-400">
          Demo password: <code className="font-mono text-brand-300">admin</code>
        </div>
      </form>
    </main>
  );
}
