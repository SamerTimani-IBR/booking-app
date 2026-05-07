import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  getBookingsForToday,
  getServiceById,
  formatDate,
  formatTime,
  getTodayIso,
  listBookings,
} from "@/lib/data";

export default function Dashboard() {
  if (cookies().get("admin_session")?.value !== "ok") redirect("/admin/login");

  const today = getTodayIso();
  const todayBookings = getBookingsForToday();
  const upcoming = listBookings({ status: "confirmed" }).filter(
    (b) => b.date > today
  );
  const totalRevenue = todayBookings.reduce((sum, b) => {
    const s = getServiceById(b.serviceId);
    return sum + (s?.price || 0);
  }, 0);
  const completedCount = todayBookings.filter(
    (b) => b.status === "completed"
  ).length;

  return (
    <main className="px-4 pb-6 pt-4">
      <div>
        <div className="text-xs uppercase tracking-wider text-slate-500">
          Today
        </div>
        <h1 className="text-2xl font-bold text-slate-900">
          {formatDate(today)}
        </h1>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <StatCard label="Bookings" value={todayBookings.length} />
        <StatCard label="Done" value={completedCount} />
        <StatCard label="Revenue" value={`$${totalRevenue}`} />
      </div>

      <section className="mt-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
          Today&apos;s schedule
        </h2>
        {todayBookings.length === 0 ? (
          <div className="mt-3 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No bookings today.
          </div>
        ) : (
          <ul className="mt-3 space-y-2">
            {todayBookings.map((b) => {
              const s = getServiceById(b.serviceId);
              return (
                <li key={b.id}>
                  <Link
                    href={`/admin/bookings/${b.id}`}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 active:bg-slate-50"
                  >
                    <div className="w-16 text-sm font-bold text-slate-900">
                      {formatTime(b.time)}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-slate-900">
                        {b.customerName}
                      </div>
                      <div className="text-xs text-slate-500">
                        {s?.emoji} {s?.name}
                      </div>
                    </div>
                    <StatusBadge status={b.status} />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <section className="mt-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
          Coming up
        </h2>
        {upcoming.length === 0 ? (
          <div className="mt-3 rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500">
            Nothing scheduled yet.
          </div>
        ) : (
          <ul className="mt-3 space-y-2">
            {upcoming.slice(0, 5).map((b) => {
              const s = getServiceById(b.serviceId);
              return (
                <li key={b.id}>
                  <Link
                    href={`/admin/bookings/${b.id}`}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3 active:bg-slate-50"
                  >
                    <div className="text-xs text-slate-500">
                      {formatDate(b.date).replace(/,.*/, "")}
                      <br />
                      <span className="font-bold text-slate-900">
                        {formatTime(b.time)}
                      </span>
                    </div>
                    <div className="flex-1 text-sm">
                      <div className="font-medium">{b.customerName}</div>
                      <div className="text-xs text-slate-500">{s?.name}</div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3 text-center">
      <div className="text-2xl font-bold text-slate-900">{value}</div>
      <div className="text-xs text-slate-500">{label}</div>
    </div>
  );
}

function StatusBadge({
  status,
}: {
  status: "confirmed" | "completed" | "cancelled";
}) {
  const styles = {
    confirmed: "bg-blue-100 text-blue-800",
    completed: "bg-green-100 text-green-800",
    cancelled: "bg-slate-200 text-slate-600",
  };
  return (
    <span
      className={`rounded-full px-2 py-1 text-[10px] font-semibold uppercase tracking-wide ${styles[status]}`}
    >
      {status}
    </span>
  );
}
