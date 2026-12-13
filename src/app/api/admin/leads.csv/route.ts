import { isAdmin } from "@/lib/admin";
import { listLeads } from "@/lib/leads-store";

export const dynamic = "force-dynamic";

function escapeCell(value: unknown): string {
  const raw = value === null || value === undefined ? "" : String(value);
  const text = /^[=+@\-]/.test(raw) ? `'${raw}` : raw;
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET() {
  if (!(await isAdmin())) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    const { leads: rows } = await listLeads(2000);

    const header = [
      "id",
      "created_at",
      "status",
      "name",
      "phone",
      "email",
      "city",
      "product",
      "volume",
      "volume_unit",
      "email_status",
      "comment",
      "source",
    ];

    const body = rows.map((row) =>
      [
        row.id,
        row.createdAt.toISOString(),
        row.status,
        row.name,
        row.phone,
        row.email,
        row.city,
        row.productName ?? row.productSlug,
        row.volume,
        row.volumeUnit,
        row.emailStatus,
        row.comment,
        row.source,
      ]
        .map(escapeCell)
        .join(";"),
    );

    const csv = `\uFEFF${header.join(";")}\n${body.join("\n")}`;

    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="lesnoy-dvor-leads.csv"',
      },
    });
  } catch (error) {
    console.error("csv export failed", error);
    return new Response("Export failed", { status: 500 });
  }
}
