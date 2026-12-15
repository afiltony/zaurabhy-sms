import { mkdir, appendFile, readFile } from "fs/promises";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");

export const LEAD_FILES = {
  contact: { file: "contact-messages.jsonl", label: "Contact messages" },
  wholesale: { file: "wholesale-enquiries.jsonl", label: "Wholesale enquiries" },
  export: { file: "export-enquiries.jsonl", label: "Export enquiries" },
  dealer: { file: "dealer-registrations.jsonl", label: "Dealer registrations" },
} as const;

export type LeadKind = keyof typeof LEAD_FILES;
type LeadFileName = (typeof LEAD_FILES)[LeadKind]["file"];

export type LeadRecord = Record<string, unknown> & { submittedAt: string };

export async function appendLead(fileName: LeadFileName, record: Record<string, unknown>) {
  await mkdir(DATA_DIR, { recursive: true });
  const line = `${JSON.stringify({ ...record, submittedAt: new Date().toISOString() })}\n`;
  await appendFile(path.join(DATA_DIR, fileName), line, "utf8");
}

/** Saved submissions of one form, newest first. */
export async function readLeads(kind: LeadKind): Promise<LeadRecord[]> {
  let content: string;
  try {
    content = await readFile(path.join(DATA_DIR, LEAD_FILES[kind].file), "utf8");
  } catch {
    return [];
  }
  return content
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => JSON.parse(line) as LeadRecord)
    .reverse();
}
