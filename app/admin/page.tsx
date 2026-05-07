import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default function AdminIndex() {
  const session = cookies().get("admin_session")?.value === "ok";
  redirect(session ? "/admin/dashboard" : "/admin/login");
}
