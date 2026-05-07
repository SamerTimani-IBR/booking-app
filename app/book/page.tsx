import Link from "next/link";
import {
  services,
  getDateOptions,
  getAvailableSlots,
  getTodayIso,
  getServiceById,
  formatTime,
} from "@/lib/data";

type SearchParams = {
  service?: string;
  date?: string;
  time?: string;
};

export default function BookPicker({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const selectedServiceId = searchParams.service;
  const selectedDate = searchParams.date || getTodayIso();
  const selectedTime = searchParams.time;
  const dateOptions = getDateOptions();
  const selectedService = selectedServiceId
    ? getServiceById(selectedServiceId)
    : undefined;
  const slots = getAvailableSlots(selectedDate);

  const buildHref = (overrides: Partial<SearchParams>) => {
    const params = new URLSearchParams();
    const next = { ...searchParams, ...overrides };
    if (next.service) params.set("service", next.service);
    if (next.date) params.set("date", next.date);
    if (next.time) params.set("time", next.time);
    return `/book?${params.toString()}`;
  };

  const canContinue = selectedService && selectedTime;

  return (
    <main className="flex min-h-screen flex-col pb-28">
      <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-slate-200 bg-white px-4 py-3">
        <Link
          href="/"
          className="rounded-full p-2 text-slate-600 hover:bg-slate-100"
          aria-label="Back"
        >
          ←
        </Link>
        <div>
          <div className="text-xs uppercase tracking-wider text-slate-500">
            Step 1 of 2
          </div>
          <h1 className="text-base font-semibold">Choose service &amp; time</h1>
        </div>
      </header>

      <section className="px-4 pt-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
          Service
        </h2>
        <ul className="mt-3 space-y-2">
          {services.map((s) => {
            const isActive = s.id === selectedServiceId;
            return (
              <li key={s.id}>
                <Link
                  href={buildHref({ service: s.id, time: undefined })}
                  className={`flex items-center gap-4 rounded-2xl border p-4 transition ${
                    isActive
                      ? "border-brand-500 bg-brand-50"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <span className="text-3xl">{s.emoji}</span>
                  <span className="flex-1">
                    <span className="block font-semibold">{s.name}</span>
                    <span className="block text-xs text-slate-500">
                      {s.description}
                    </span>
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    ${s.price}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {selectedService && (
        <>
          <section className="px-4 pt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Date
            </h2>
            <div className="mt-3 -mx-4 overflow-x-auto px-4">
              <div className="flex gap-2 pb-1">
                {dateOptions.map((d) => {
                  const isActive = d.iso === selectedDate;
                  return (
                    <Link
                      key={d.iso}
                      href={buildHref({ date: d.iso, time: undefined })}
                      className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm transition ${
                        isActive
                          ? "border-brand-600 bg-brand-600 text-white"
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

          <section className="px-4 pt-6">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              Time
            </h2>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {slots.map((slot) => {
                const isActive = slot.time === selectedTime;
                if (!slot.available) {
                  return (
                    <div
                      key={slot.time}
                      className="rounded-xl border border-slate-100 bg-slate-50 py-3 text-center text-sm text-slate-300 line-through"
                      aria-disabled
                    >
                      {formatTime(slot.time)}
                    </div>
                  );
                }
                return (
                  <Link
                    key={slot.time}
                    href={buildHref({ time: slot.time })}
                    className={`rounded-xl border py-3 text-center text-sm font-medium transition ${
                      isActive
                        ? "border-brand-600 bg-brand-600 text-white"
                        : "border-slate-200 bg-white text-slate-800"
                    }`}
                  >
                    {formatTime(slot.time)}
                  </Link>
                );
              })}
            </div>
          </section>
        </>
      )}

      <div className="fixed inset-x-0 bottom-0 mx-auto max-w-md border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur">
        {canContinue ? (
          <Link
            href={`/book/details?service=${selectedServiceId}&date=${selectedDate}&time=${selectedTime}`}
            className="block rounded-2xl bg-brand-600 py-4 text-center text-base font-semibold text-white shadow-lg shadow-brand-600/30"
          >
            Continue · ${selectedService!.price}
          </Link>
        ) : (
          <div className="rounded-2xl bg-slate-200 py-4 text-center text-sm text-slate-500">
            {selectedService ? "Pick a time to continue" : "Pick a service"}
          </div>
        )}
      </div>
    </main>
  );
}
