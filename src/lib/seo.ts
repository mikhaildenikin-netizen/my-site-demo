import { headers } from "next/headers";

/**
 * Публичный адрес сайта: сначала явная настройка, затем домен текущего запроса.
 * Позволяет корректно работать и на локальном компьютере, и на Netlify/своём домене.
 */
export async function getSiteOrigin(): Promise<string | undefined> {
  const configured = (
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.SITE_URL ??
    ""
  ).trim();

  if (configured) {
    try {
      const url = new URL(configured);
      if (url.protocol === "http:" || url.protocol === "https:") return url.origin;
    } catch {
      console.warn("NEXT_PUBLIC_SITE_URL задан некорректно — использую домен запроса");
    }
  }

  try {
    const requestHeaders = await headers();
    const host =
      requestHeaders.get("x-forwarded-host")?.split(",")[0]?.trim() ||
      requestHeaders.get("host")?.trim();

    if (!host) return undefined;

    const forwardedProtocol = requestHeaders.get("x-forwarded-proto")?.split(",")[0]?.trim();
    const isLocal = host.startsWith("localhost") || host.startsWith("127.0.0.1");
    const protocol = forwardedProtocol ?? (isLocal ? "http" : "https");

    return new URL(`${protocol}://${host}`).origin;
  } catch {
    return undefined;
  }
}

/** Абсолютный адрес страницы с учётом домена. */
export async function absoluteUrl(path = "/"): Promise<string> {
  const origin = await getSiteOrigin();
  if (!origin) return path;
  return new URL(path, origin).toString();
}
