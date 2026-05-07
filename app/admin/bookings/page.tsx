import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  listBookings,
  getServiceById,
  getDateOptions,
  formatDate,
  formatTime,
  type Booking,
} from "@/lib/data";

type SearchParams = {
  date?: string;
  status?: string;
};

export default function BookingsList({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  if (cookies().get("admin_session")?.value !== "ok") redirect("/admin/login");

  const dateFilter = searchParams.date && searchParams.date !== "all"
    ? searchParams.date
    : undefined;
  const statusFilter = (searchParams.status as Booking["status"] | "all") || "all";
  const bookings = listBookings({ date: dateFilter, status: statusFilter });

  const dateOptions = getDateOptions();
  const statusOptions: { id: Booking["status"] | "all"; label: string }[] = [
    { id: "all", label: "All" },
    { id: "confirmed", label: "Confirmed" },
    { id: "completed", label: "Done" },
    { id: "cancelled", label: "Cancelled" },
  ];

  const buildHref = (overrides: Partial<SearchParams>) => {
    const next = { ...searchParams, ...overrides };
    const params = new URLSearchParams();
    if (next.date) params.set("date", next.date);
    if (next.status) params.set("status", next.status);
    const qs = params.toString();
    return qs ? `/admin/bookings?${qs}` : "/admin/bookings";
  };

  return (
    <main className="px-4 pb-6 pt-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">All bookings</h1>
        <div className="text-xs text-slate-500">{bookings.length} found</div>
      </div>

      <section className="mt-4">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Date
        </div>
        <div className="mt-2 -mx-4 overflow-x-auto px-4">
          <div className="flex gap-2 pb-1">
            <Link
              href={buildHref({ date: "all" })}
              className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs ${
                !dateFilter
                  ? "border-slate-900 bg-slate-900 text-white"
                  : "border-slate-200 bg-white text-slate-700"
              }`}
            >
              All dates
            </Link>
            {dateOptions.map((d) => {
              const isActive = dateFilter === d.iso;
              return (
                <Link
                  key={d.iso}
                  href={buildHref({ date: d.iso })}
                  className={`whitespace-nowrap rounded-full border px-3 py-1.5 text-xs ${
                    isActive
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  {d.label}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mt-3">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Status
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {statusOptions.map((s) => {
            const isActive = statusFilter === s.id;
            return (
              <Link
                key={s.id}
                href={buildHref({ status: s.id })}
                className={`rounded-full border px-3 py-1.5 text-xs ${
                  isActive
                    ? "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                {s.label}
              </Link>
            );
          })}
        </div>
      </section>

      <ul className="mt-5 space-y-2">
        {bookings.length === 0 && (
          <li className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
            No bookings match.
          </li>
        )}
        {bookings.map((b) => {
          const s = getServiceById(b.serviceId);
          return (
            <li key={b.id}>
              <Link
                href={`/admin/bookings/${b.id}`}
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 active:bg-slate-50"
              >
                <div className="w-20 text-xs text-slate-500">
                  {formatDate(b.date).split(",")[0]}
                  <br />
                  <span className="text-base font-bold text-slate-900">
                    {formatTime(b.time)}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="font-medium text-slate-900">
                    {b.customerName}
                  </div>
                  <div className="text-xs text-slate-500">
                    {s?.emoji} {s?.name} · {b.id}
                  </div>
                </div>
                <StatusBadge status={b.status} />
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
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
