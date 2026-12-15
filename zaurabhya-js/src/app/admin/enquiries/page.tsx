import Link from "next/link";
import { AdminHeader, formatAdminDate } from "@/components/admin/AdminChrome";
import { requireAdmin } from "@/lib/admin/auth";
import { LEAD_FILES, readLeads, type LeadKind } from "@/lib/leads";

/** "businessName" -> "Business name" */
const labelFor = (key: string) => {
  const words = key.replace(/([A-Z])/g, " $1").toLowerCase();
  return words[0].toUpperCase() + words.slice(1);
};

function show(value: unknown) {
  if (value === true) return "Yes";
  if (value === false) return "No";
  if (value === null || value === undefined || value === "") return "-";
  return String(value);
}

export default async function AdminEnquiriesPage(props: PageProps<"/admin/enquiries">) {
  await requireAdmin();
  const params = await props.searchParams;
  const kinds = Object.keys(LEAD_FILES) as LeadKind[];
  const kind = kinds.find((k) => k === params.type) ?? "contact";

  const counts = await Promise.all(kinds.map(async (k) => (await readLeads(k)).length));
  const leads = await readLeads(kind);
  const columns = [
    ...new Set(leads.flatMap((lead) => Object.keys(lead)).filter((key) => key !== "submittedAt")),
  ];

  return (
    <>
      <AdminHeader title="Enquiries" />

      <div className="mb-4 flex flex-wrap gap-2 text-xs font-bold">
        {kinds.map((k, i) => (
          <Link
            key={k}
            href={`/admin/enquiries?type=${k}`}
            className={`rounded-full border px-3 py-1.5 ${
              k === kind
                ? "border-teal bg-teal text-teal-foreground"
                : "border-border bg-white text-ink-soft hover:border-teal"
            }`}
          >
            {LEAD_FILES[k].label} ({counts[i]})
          </Link>
        ))}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-cream text-xs uppercase tracking-wide text-ink-muted">
            <tr>
              <th className="px-3 py-3 font-bold">Received</th>
              {columns.map((key) => (
                <th key={key} className="px-3 py-3 font-bold">
                  {labelFor(key)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {leads.map((lead, i) => (
              <tr key={`${lead.submittedAt}-${i}`} className="align-top">
                <td className="whitespace-nowrap px-3 py-3 text-ink-soft">
                  {formatAdminDate(lead.submittedAt)}
                </td>
                {columns.map((key) => {
                  const value = show(lead[key]);
                  return (
                    <td key={key} className="max-w-xs whitespace-pre-wrap break-words px-3 py-3 text-ink">
                      {key === "email" && value !== "-" ? (
                        <a href={`mailto:${value}`} className="text-blue hover:underline">{value}</a>
                      ) : key === "phone" && value !== "-" ? (
                        <a href={`tel:${value}`} className="text-blue hover:underline">{value}</a>
                      ) : (
                        value
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
            {leads.length === 0 && (
              <tr>
                <td colSpan={columns.length + 1} className="px-3 py-10 text-center text-ink-muted">
                  Nothing received yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
