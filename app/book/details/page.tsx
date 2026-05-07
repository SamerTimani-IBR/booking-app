import Link from "next/link";
import { redirect } from "next/navigation";
import {
  getServiceById,
  formatDate,
  formatTime,
  isSlotClosed,
  isSlotBooked,
} from "@/lib/data";
import { submitBooking } from "@/lib/actions";

type SearchParams = {
  service?: string;
  date?: string;
  time?: string;
};

export default function BookingDetails({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { service: serviceId, date, time } = searchParams;
  if (!serviceId || !date || !time) redirect("/book");
  const service = getServiceById(serviceId!);
  if (!service) redirect("/book");
  if (isSlotClosed(date!, time!) || isSlotBooked(date!, time!)) {
    redirect(`/book?service=${serviceId}&date=${date}`);
  }

  return (
    <main className="flex min-h-screen flex-col pb-28">
      <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3">
        <Link
          href={`/book?service=${serviceId}&date=${date}&time=${time}`}
          className="rounded-full p-2 text-slate-600 hover:bg-slate-100"
          aria-label="Back"
        >
          ←
        </Link>
        <div>
          <div className="text-xs uppercase tracking-wider text-slate-500">
            Step 2 of 2
          </div>
          <h1 className="text-base font-semibold">Your details</h1>
        </div>
      </header>

      <section className="mx-4 mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{service!.emoji}</span>
          <div className="flex-1">
            <div className="font-semibold">{service!.name}</div>
            <div className="text-xs text-slate-500">
              {formatDate(date!)} · {formatTime(time!)}
            </div>
          </div>
          <div className="text-sm font-semibold">${service!.price}</div>
        </div>
      </section>

      <form action={submitBooking} className="flex flex-1 flex-col px-4 pt-6">
        <input type="hidden" name="serviceId" value={serviceId} />
        <input type="hidden" name="date" value={date} />
        <input type="hidden" name="time" value={time} />

        <label className="block">
          <span className="text-sm font-medium text-slate-700">
            Full name
          </span>
          <input
            name="customerName"
            type="text"
            required
            autoComplete="name"
            placeholder="Jane Doe"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base outline-none focus:border-brand-500"
          />
        </label>

        <label className="mt-4 block">
          <span className="text-sm font-medium text-slate-700">
            Phone number
          </span>
          <input
            name="customerPhone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            placeholder="(555) 123-4567"
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base outline-none focus:border-brand-500"
          />
          <span className="mt-1 block text-xs text-slate-500">
            We&apos;ll text you a reminder the day before.
          </span>
        </label>

        <label className="mt-4 block">
          <span className="text-sm font-medium text-slate-700">
            Notes <span className="text-slate-400">(optional)</span>
          </span>
          <textarea
            name="notes"
            rows={3}
            placeholder="Allergies, preferences, etc."
            className="mt-1 w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-base outline-none focus:border-brand-500"
          />
        </label>

        <div className="fixed inset-x-0 bottom-0 mx-auto max-w-md border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur">
          <button
            type="submit"
            className="block w-full rounded-2xl bg-brand-600 py-4 text-center text-base font-semibold text-white shadow-lg shadow-brand-600/30 active:scale-[0.99]"
          >
            Confirm booking
          </button>
        </div>
      </form>
    </main>
  );
}
