"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { ADMIN_COOKIE, checkPassword, isAdmin, sessionToken } from "@/lib/admin";
import { removeLead, setLeadStatus } from "@/lib/leads-store";

const ALLOWED_STATUSES = ["new", "in_progress", "done", "rejected"];

export async function loginAction(formData: FormData) {
  const password = String(formData.get("password") ?? "");

  if (!checkPassword(password)) {
    redirect("/admin/login?error=1");
  }

  const store = await cookies();
  store.set(ADMIN_COOKIE, sessionToken(), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect("/admin");
}

export async function logoutAction() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

export async function updateLeadStatus(formData: FormData) {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

  const id = Number(formData.get("id"));
  const status = String(formData.get("status") ?? "");

  if (!Number.isInteger(id) || !ALLOWED_STATUSES.includes(status)) {
    return;
  }

  await setLeadStatus(id, status);
  revalidatePath("/admin");
}

export async function deleteLead(formData: FormData) {
  if (!(await isAdmin())) {
    redirect("/admin/login");
  }

  const id = Number(formData.get("id"));

  if (!Number.isInteger(id)) {
    return;
  }

  await removeLead(id);
  revalidatePath("/admin");
}
