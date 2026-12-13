import { getAnalyticsSettings } from "@/lib/integrations";
export const dynamic = "force-dynamic";
export async function GET() {
  return Response.json(await getAnalyticsSettings(), { headers: { "Cache-Control": "no-store" } });
}
