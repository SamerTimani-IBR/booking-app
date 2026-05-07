"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import {
  createBooking,
  updateBookingStatus,
  toggleSlot,
  type Booking,
} from "./data";

export async function submitBooking(formData: FormData) {
  const customerName = String(formData.get("customerName") || "").trim();
  const customerPhone = String(formData.get("customerPhone") || "").trim();
  const serviceId = String(formData.get("serviceId") || "");
  const date = String(formData.get("date") || "");
  const time = String(formData.get("time") || "");
  const notes = String(formData.get("notes") || "").trim() || undefined;

  if (!customerName || !customerPhone || !serviceId || !date || !time) {
    redirect("/book");
  }

  const booking = createBooking({
    customerName,
    customerPhone,
    serviceId,
    date,
    time,
    notes,
  });

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/bookings");
  redirect(`/confirmation/${booking.id}`);
}

export async function setBookingStatus(
  id: string,
  status: Booking["status"]
) {
  updateBookingStatus(id, status);
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/bookings");
  revalidatePath(`/admin/bookings/${id}`);
}

export async function toggleSlotAction(date: string, time: string) {
  toggleSlot(date, time);
  revalidatePath("/admin/slots");
  revalidatePath("/book");
}

export async function adminLogin(formData: FormData) {
  const password = String(formData.get("password") || "");
  if (password !== "admin") {
    redirect("/admin/login?error=1");
  }
  cookies().set("admin_session", "ok", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
  redirect("/admin/dashboard");
}

export async function adminLogout() {
  cookies().delete("admin_session");
  redirect("/admin/login");
}
