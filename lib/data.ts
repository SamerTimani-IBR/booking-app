// In-memory data store for the booking demo.
// Persists across requests for the lifetime of the dev server.

export type Service = {
  id: string;
  name: string;
  description: string;
  durationMinutes: number;
  price: number;
  emoji: string;
};

export type Booking = {
  id: string;
  customerName: string;
  customerPhone: string;
  serviceId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  notes?: string;
  status: "confirmed" | "completed" | "cancelled";
  createdAt: string;
};

export const services: Service[] = [
  {
    id: "swedish",
    name: "Swedish Massage",
    description: "60 min full-body relaxation massage",
    durationMinutes: 60,
    price: 80,
    emoji: "💆",
  },
  {
    id: "deep-tissue",
    name: "Deep Tissue Massage",
    description: "60 min focused pressure for tight muscles",
    durationMinutes: 60,
    price: 95,
    emoji: "💪",
  },
  {
    id: "facial",
    name: "Classic Facial",
    description: "45 min deep cleansing and hydration",
    durationMinutes: 45,
    price: 65,
    emoji: "✨",
  },
  {
    id: "manicure",
    name: "Manicure",
    description: "30 min nail shaping, polish, and care",
    durationMinutes: 30,
    price: 35,
    emoji: "💅",
  },
  {
    id: "pedicure",
    name: "Pedicure",
    description: "45 min foot soak, scrub, and polish",
    durationMinutes: 45,
    price: 50,
    emoji: "🦶",
  },
];

const TODAY_ISO = "2026-05-03";

function addDays(iso: string, days: number): string {
  const d = new Date(iso + "T00:00:00");
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function getDateOptions(): { iso: string; label: string }[] {
  const opts: { iso: string; label: string }[] = [];
  for (let i = 0; i < 7; i++) {
    const iso = addDays(TODAY_ISO, i);
    const d = new Date(iso + "T00:00:00");
    const weekday = d.toLocaleDateString("en-US", { weekday: "short" });
    const monthDay = d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    const label = i === 0 ? `Today · ${monthDay}` : `${weekday} · ${monthDay}`;
    opts.push({ iso, label });
  }
  return opts;
}

export const ALL_TIMES: string[] = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
];

// Mutable state — closed slots and bookings.
const closedSlots: Set<string> = new Set([
  `${TODAY_ISO}_15:00`,
  `${TODAY_ISO}_15:30`,
  `${addDays(TODAY_ISO, 1)}_09:00`,
]);

let bookings: Booking[] = [
  {
    id: "BK1001",
    customerName: "Sarah Chen",
    customerPhone: "555-0142",
    serviceId: "swedish",
    date: TODAY_ISO,
    time: "10:00",
    notes: "Prefers low pressure on shoulders",
    status: "confirmed",
    createdAt: "2026-05-01T14:23:00Z",
  },
  {
    id: "BK1002",
    customerName: "Marcus Johnson",
    customerPhone: "555-0198",
    serviceId: "deep-tissue",
    date: TODAY_ISO,
    time: "11:30",
    status: "confirmed",
    createdAt: "2026-05-02T09:11:00Z",
  },
  {
    id: "BK1003",
    customerName: "Priya Patel",
    customerPhone: "555-0173",
    serviceId: "facial",
    date: TODAY_ISO,
    time: "13:00",
    notes: "Sensitive skin",
    status: "completed",
    createdAt: "2026-04-28T18:02:00Z",
  },
  {
    id: "BK1004",
    customerName: "Diego Ramirez",
    customerPhone: "555-0156",
    serviceId: "pedicure",
    date: TODAY_ISO,
    time: "14:30",
    status: "confirmed",
    createdAt: "2026-05-02T20:45:00Z",
  },
  {
    id: "BK1005",
    customerName: "Aisha Khan",
    customerPhone: "555-0119",
    serviceId: "manicure",
    date: addDays(TODAY_ISO, 1),
    time: "10:30",
    status: "confirmed",
    createdAt: "2026-05-02T11:00:00Z",
  },
  {
    id: "BK1006",
    customerName: "Tom Becker",
    customerPhone: "555-0167",
    serviceId: "swedish",
    date: addDays(TODAY_ISO, 2),
    time: "16:00",
    status: "confirmed",
    createdAt: "2026-05-02T22:30:00Z",
  },
  {
    id: "BK1007",
    customerName: "Lena Wright",
    customerPhone: "555-0124",
    serviceId: "facial",
    date: addDays(TODAY_ISO, -1),
    time: "11:00",
    status: "cancelled",
    createdAt: "2026-04-30T14:15:00Z",
  },
];

let nextRef = 1008;

export function getServiceById(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}

export function isSlotClosed(date: string, time: string): boolean {
  return closedSlots.has(`${date}_${time}`);
}

export function isSlotBooked(date: string, time: string): boolean {
  return bookings.some(
    (b) =>
      b.date === date &&
      b.time === time &&
      (b.status === "confirmed" || b.status === "completed")
  );
}

export function getAvailableSlots(
  date: string
): { time: string; available: boolean; reason?: "closed" | "booked" }[] {
  return ALL_TIMES.map((time) => {
    if (isSlotClosed(date, time))
      return { time, available: false, reason: "closed" as const };
    if (isSlotBooked(date, time))
      return { time, available: false, reason: "booked" as const };
    return { time, available: true };
  });
}

export function getAllSlots(
  date: string
): { time: string; isOpen: boolean }[] {
  return ALL_TIMES.map((time) => ({
    time,
    isOpen: !isSlotClosed(date, time),
  }));
}

export function toggleSlot(date: string, time: string): void {
  const key = `${date}_${time}`;
  if (closedSlots.has(key)) closedSlots.delete(key);
  else closedSlots.add(key);
}

export function listBookings(filters?: {
  date?: string;
  status?: Booking["status"] | "all";
}): Booking[] {
  let result = [...bookings];
  if (filters?.date) result = result.filter((b) => b.date === filters.date);
  if (filters?.status && filters.status !== "all")
    result = result.filter((b) => b.status === filters.status);
  return result.sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    return a.time.localeCompare(b.time);
  });
}

export function getBookingsForToday(): Booking[] {
  return listBookings({ date: TODAY_ISO }).filter(
    (b) => b.status !== "cancelled"
  );
}

export function getBookingById(id: string): Booking | undefined {
  return bookings.find((b) => b.id === id);
}

export function createBooking(input: {
  customerName: string;
  customerPhone: string;
  serviceId: string;
  date: string;
  time: string;
  notes?: string;
}): Booking {
  const id = `BK${nextRef++}`;
  const booking: Booking = {
    id,
    ...input,
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };
  bookings.push(booking);
  return booking;
}

export function updateBookingStatus(
  id: string,
  status: Booking["status"]
): Booking | undefined {
  const b = bookings.find((x) => x.id === id);
  if (b) b.status = status;
  return b;
}

export function getTodayIso(): string {
  return TODAY_ISO;
}

export function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${m.toString().padStart(2, "0")} ${period}`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });
}
