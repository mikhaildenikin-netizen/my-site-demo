import "server-only";
import nodemailer from "nodemailer";
import type { Lead } from "@/db/schema";
import { claimLeadEmail, getLead, setLeadEmailResult, type LeadsMode } from "@/lib/leads-store";

export const LEAD_EMAIL = "mikhail.denikin@gmail.com";
export function mailConfiguration() {
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASSWORD;
  const from = process.env.SMTP_FROM?.trim() || user;
  return {
    host, port, user, pass, from,
    ready: Boolean(user && pass && from && port > 0 && port <= 65535),
  };
}
export function mailStatus() {
  const config = mailConfiguration();
  return { configured: config.ready, recipient: LEAD_EMAIL, host: config.host, sender: config.from ?? null };
}
const escapeHtml = (str: string) => str.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

export function leadMessage(lead: Lead) {
  const unit = lead.volumeUnit === "m3" ? "м³" : lead.volumeUnit === "piece" ? "шт." : "м²";
  const rows = [
    ["Заявка", `№${lead.id}`],
    ["Дата", new Intl.DateTimeFormat("ru-RU", { dateStyle: "short", timeStyle: "short", timeZone: "Europe/Moscow" }).format(lead.createdAt)],
    ["Имя", lead.name], ["Телефон", lead.phone], ["Email", lead.email || "—"],
    ["Город", lead.city || "—"], ["Продукция", lead.productName || "Нужен подбор"],
    ["Количество", lead.volume ? `${lead.volume} ${unit}` : "Не указано"],
    ["Комментарий", lead.comment || "—"], ["Форма", lead.source],
  ];
  return {
    subject: `Лесной двор — новая заявка №${lead.id}`,
    text: rows.map(([key, value]) => `${key}: ${value}`).join("\n"),
    html: `<div style="font:15px Arial,sans-serif;color:#16211c;max-width:640px"><h2>Лесной двор · новая заявка</h2><table style="border-collapse:collapse;width:100%">${rows.map(([key, value]) => `<tr><th style="text-align:left;padding:12px;border-bottom:1px solid #e2e2da;vertical-align:top">${escapeHtml(key)}</th><td style="padding:12px;border-bottom:1px solid #e2e2da;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`).join("")}</table><p>Заявка также сохранена в кабинете менеджера.</p></div>`,
  };
}

export async function notifyLead(id: number, mode: LeadsMode) {
  const config = mailConfiguration();
  const lead = await getLead(id, mode);
  if (!lead) return "missing";
  if (lead.emailStatus === "sent") return "sent";
  if (!config.ready) {
    await setLeadEmailResult(id, mode, "not_configured", "Не заданы SMTP_USER и SMTP_PASSWORD. Заявка сохранена; письмо можно отправить после настройки.");
    return "not_configured";
  }
  if (!(await claimLeadEmail(id, mode))) return "sending";
  try {
    const localTest = ["localhost", "127.0.0.1"].includes(config.host);
    const transport = nodemailer.createTransport({
      host: config.host, port: config.port, secure: config.port === 465,
      requireTLS: config.port !== 465 && !localTest,
      auth: { user: config.user!, pass: config.pass! },
      connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
      disableFileAccess: true, disableUrlAccess: true,
    });
    const result = await transport.sendMail({
      from: config.from!, to: LEAD_EMAIL,
      replyTo: lead.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email) ? lead.email : undefined,
      ...leadMessage(lead),
    });
    if (result.rejected.length || !result.accepted.length) throw new Error("Recipient rejected");
    await setLeadEmailResult(id, mode, "sent");
    return "sent";
  } catch (error) {
    const code = (error as { code?: string }).code;
    const message = code === "EAUTH"
      ? "SMTP отклонил авторизацию. Проверьте логин и пароль приложения."
      : "Почтовый сервер не подтвердил отправку. Проверьте SMTP и повторите отправку.";
    // Не сохраняем сырой ответ SMTP: в нём могут быть чувствительные данные.
    await setLeadEmailResult(id, mode, "failed", message);
    console.error("Lead notification failed", { id, code: code ?? "SMTP_ERROR" });
    return "failed";
  }
}
