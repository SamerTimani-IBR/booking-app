import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  getDateOptions,
  getAllSlots,
  isSlotBooked,
  getTodayIso,
  formatTime,
  formatDate,
} from "@/lib/data";
import { toggleSlotAction } from "@/lib/actions";

export default function SlotManager({
  searchParams,
}: {
  searchParams: { date?: string };
}) {
  if (cookies().get("admin_session")?.value !== "ok") redirect("/admin/login");

  const selectedDate = searchParams.date || getTodayIso();
  const dateOptions = getDateOptions();
  const slots = getAllSlots(selectedDate);

  return (
    <main className="px-4 pb-6 pt-4">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Slot manager</h1>
        <p className="text-sm text-slate-600">
          Open or close time slots so customers can or can&apos;t book them.
        </p>
      </div>

      <div className="mt-4 -mx-4 overflow-x-auto px-4">
        <div className="flex gap-2 pb-1">
          {dateOptions.map((d) => {
            const isActive = selectedDate === d.iso;
            return (
              <Link
                key={d.iso}
                href={`/admin/slots?date=${d.iso}`}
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

      <div className="mt-4 text-sm font-semibold text-slate-700">
        {formatDate(selectedDate)}
      </div>

      <div className="mt-3 flex gap-3 text-[11px] text-slate-500">
        <Legend dotClass="bg-green-500" label="Open" />
        <Legend dotClass="bg-slate-300" label="Closed" />
        <Legend dotClass="bg-blue-500" label="Booked" />
      </div>

      <ul className="mt-3 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        {slots.map((slot) => {
          const booked = isSlotBooked(selectedDate, slot.time);
          return (
            <li
              key={slot.time}
              className="flex items-center justify-between px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    booked
                      ? "bg-blue-500"
                      : slot.isOpen
                      ? "bg-green-500"
                      : "bg-slate-300"
                  }`}
                />
                <span className="font-medium text-slate-900">
                  {formatTime(slot.time)}
                </span>
                {booked && (
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-semibold text-blue-800">
                    BOOKED
                  </span>
                )}
              </div>
              {booked ? (
                <span className="text-xs text-slate-400">Locked</span>
              ) : (
                <ToggleForm
                  date={selectedDate}
                  time={slot.time}
                  isOpen={slot.isOpen}
                />
              )}
            </li>
          );
        })}
      </ul>
    </main>
  );
}

function Legend({
  dotClass,
  label,
}: {
  dotClass: string;
  label: string;
}) {
  return (
    <span className="flex items-center gap-1.5">
      <span className={`h-2 w-2 rounded-full ${dotClass}`} />
      {label}
    </span>
  );
}

function ToggleForm({
  date,
  time,
  isOpen,
}: {
  date: string;
  time: string;
  isOpen: boolean;
}) {
  const action = async () => {
    "use server";
    await toggleSlotAction(date, time);
  };
  return (
    <form action={action}>
      <button
        type="submit"
        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
          isOpen
            ? "bg-green-100 text-green-800"
            : "bg-slate-200 text-slate-600"
        }`}
      >
        {isOpen ? "Open" : "Closed"}
      </button>
    </form>
  );
}
