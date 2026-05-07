import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getBookingById,
  getServiceById,
  formatDate,
  formatTime,
} from "@/lib/data";

export default function Confirmation({
  params,
}: {
  params: { ref: string };
}) {
  const booking = getBookingById(params.ref);
  if (!booking) notFound();
  const service = getServiceById(booking!.serviceId);

  return (
    <main className="flex min-h-screen flex-col">
      <section className="flex flex-col items-center bg-gradient-to-br from-brand-500 to-brand-700 px-6 pb-10 pt-16 text-white">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 text-4xl">
          ✓
        </div>
        <h1 className="mt-5 text-2xl font-bold">You&apos;re booked!</h1>
        <p className="mt-2 text-sm text-brand-50/90">
          A reminder will be texted to {booking!.customerPhone}.
        </p>
      </section>

      <section className="mx-4 -mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="text-xs uppercase tracking-wider text-slate-500">
          Booking reference
        </div>
        <div className="mt-1 text-2xl font-mono font-bold text-slate-900">
          {booking!.id}
        </div>

        <hr className="my-4 border-slate-100" />

        <dl className="space-y-3 text-sm">
          <div className="flex justify-between">
            <dt className="text-slate-500">Service</dt>
            <dd className="font-medium text-slate-900">
              {service?.emoji} {service?.name}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">When</dt>
            <dd className="text-right font-medium text-slate-900">
              {formatDate(booking!.date)}
              <br />
              <span className="text-slate-600">
                {formatTime(booking!.time)}
              </span>
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Name</dt>
            <dd className="font-medium text-slate-900">
              {booking!.customerName}
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-slate-500">Total</dt>
            <dd className="font-medium text-slate-900">${service?.price}</dd>
          </div>
        </dl>
      </section>

      <section className="mx-4 mt-5 rounded-2xl bg-slate-50 p-5 text-sm text-slate-700">
        <h2 className="font-semibold text-slate-900">What happens next</h2>
        <ol className="mt-3 space-y-2 text-slate-600">
          <li>1. Show up 5 minutes early — we&apos;re at 142 Bloom St.</li>
          <li>
            2. Pay at the front desk after your service. We accept card or
            cash.
          </li>
          <li>
            3. Need to change your booking? Call us at{" "}
            <a className="font-semibold text-brand-700">555-0100</a>.
          </li>
        </ol>
      </section>

      <div className="mt-auto p-4">
        <Link
          href="/"
          className="block rounded-2xl border border-slate-200 bg-white py-4 text-center text-base font-semibold text-slate-800"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
