import Link from "next/link";
import { cookies } from "next/headers";
import { redirect, notFound } from "next/navigation";
import {
  getBookingById,
  getServiceById,
  formatDate,
  formatTime,
} from "@/lib/data";
import { setBookingStatus } from "@/lib/actions";

export default function BookingDetail({
  params,
}: {
  params: { id: string };
}) {
  if (cookies().get("admin_session")?.value !== "ok") redirect("/admin/login");

  const booking = getBookingById(params.id);
  if (!booking) notFound();
  const service = getServiceById(booking!.serviceId);

  const markDone = async () => {
    "use server";
    await setBookingStatus(params.id, "completed");
  };
  const cancel = async () => {
    "use server";
    await setBookingStatus(params.id, "cancelled");
  };
  const reopen = async () => {
    "use server";
    await setBookingStatus(params.id, "confirmed");
  };

  return (
    <main className="pb-6">
      <header className="flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3">
        <Link
          href="/admin/bookings"
          className="rounded-full p-2 text-slate-600 hover:bg-slate-100"
          aria-label="Back"
        >
          ←
        </Link>
        <div>
          <div className="text-xs uppercase tracking-wider text-slate-500">
            Booking
          </div>
          <h1 className="font-mono text-base font-bold">{booking!.id}</h1>
        </div>
        <div className="ml-auto">
          <StatusBadge status={booking!.status} />
        </div>
      </header>

      <section className="mx-4 mt-4 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="text-xs uppercase tracking-wider text-slate-500">
          When
        </div>
        <div className="mt-1 text-xl font-bold text-slate-900">
          {formatDate(booking!.date)}
        </div>
        <div className="text-base text-slate-700">
          {formatTime(booking!.time)}
        </div>
      </section>

      <section className="mx-4 mt-3 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{service?.emoji}</span>
          <div className="flex-1">
            <div className="text-xs text-slate-500">Service</div>
            <div className="font-semibold text-slate-900">
              {service?.name}
            </div>
            <div className="text-xs text-slate-500">
              {service?.durationMinutes} min · ${service?.price}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-4 mt-3 rounded-2xl border border-slate-200 bg-white p-5">
        <div className="text-xs uppercase tracking-wider text-slate-500">
          Customer
        </div>
        <div className="mt-1 font-semibold text-slate-900">
          {booking!.customerName}
        </div>
        <a
          href={`tel:${booking!.customerPhone}`}
          className="mt-1 inline-flex items-center gap-1 text-sm text-brand-700"
        >
          📞 {booking!.customerPhone}
        </a>
      </section>

      {booking!.notes && (
        <section className="mx-4 mt-3 rounded-2xl border border-slate-200 bg-amber-50 p-5">
          <div className="text-xs uppercase tracking-wider text-amber-700">
            Notes
          </div>
          <div className="mt-1 text-sm text-amber-900">{booking!.notes}</div>
        </section>
      )}

      <section className="mx-4 mt-3 text-xs text-slate-500">
        Booked on {new Date(booking!.createdAt).toLocaleString()}
      </section>

      <section className="mx-4 mt-6 space-y-2">
        {booking!.status === "confirmed" && (
          <>
            <form action={markDone}>
              <button
                type="submit"
                className="w-full rounded-2xl bg-green-600 py-4 text-base font-semibold text-white shadow-lg shadow-green-600/20"
              >
                ✓ Mark as done
              </button>
            </form>
            <form action={cancel}>
              <button
                type="submit"
                className="w-full rounded-2xl border border-red-300 bg-white py-4 text-base font-semibold text-red-700"
              >
                Cancel booking
              </button>
            </form>
          </>
        )}
        {(booking!.status === "completed" ||
          booking!.status === "cancelled") && (
          <form action={reopen}>
            <button
              type="submit"
              className="w-full rounded-2xl border border-slate-300 bg-white py-4 text-base font-semibold text-slate-700"
            >
              Reopen as confirmed
            </button>
          </form>
        )}
      </section>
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
