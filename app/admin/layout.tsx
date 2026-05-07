import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminLogout } from "@/lib/actions";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = cookies().get("admin_session")?.value === "ok";

  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      {session && <AdminTopBar />}
      <div className="flex-1">{children}</div>
      {session && <AdminTabBar />}
    </div>
  );
}

function AdminTopBar() {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-slate-900 px-4 py-3 text-white">
      <div>
        <div className="text-xs uppercase tracking-widest text-slate-400">
          Bloom Spa
        </div>
        <div className="text-base font-semibold">Admin</div>
      </div>
      <form action={adminLogout}>
        <button className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200">
          Sign out
        </button>
      </form>
    </header>
  );
}

function AdminTabBar() {
  const tabs = [
    { href: "/admin/dashboard", label: "Today", icon: "📅" },
    { href: "/admin/bookings", label: "Bookings", icon: "📋" },
    { href: "/admin/slots", label: "Slots", icon: "⏰" },
  ];
  return (
    <nav className="sticky bottom-0 grid grid-cols-3 border-t border-slate-200 bg-white">
      {tabs.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          className="flex flex-col items-center gap-1 py-3 text-xs text-slate-600"
        >
          <span className="text-lg">{t.icon}</span>
          <span>{t.label}</span>
        </Link>
      ))}
    </nav>
  );
}
