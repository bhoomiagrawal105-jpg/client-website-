import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

export type InquiryStatus = "new" | "read" | "responded" | "archived";

export type Inquiry = {
  id: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  message: string;
  status: InquiryStatus;
  createdAt: string; // ISO
  reply?: string;
  repliedAt?: string;
};

export type NewInquiry = Omit<Inquiry, "id" | "status" | "createdAt">;

/*
 * STORAGE LAYER
 * -------------
 * - If DATABASE_URL is set (e.g. on Vercel with a Neon Postgres database),
 *   inquiries are stored in Postgres — persistent and production-ready.
 * - Otherwise (local development), it falls back to a JSON file so you can
 *   run it with `npm run dev` without any database setup.
 *
 * The exported functions are identical either way, so the rest of the app
 * doesn't care which backend is active.
 */

const useDb = Boolean(process.env.DATABASE_URL);

/* ------------------------- Postgres (Neon) backend ------------------------- */

let ensured = false;
async function db() {
  const { neon } = await import("@neondatabase/serverless");
  const sql = neon(process.env.DATABASE_URL!);
  if (!ensured) {
    await sql`
      CREATE TABLE IF NOT EXISTS inquiries (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        company TEXT DEFAULT '',
        phone TEXT DEFAULT '',
        email TEXT NOT NULL,
        message TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'new',
        created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
        reply TEXT,
        replied_at TIMESTAMPTZ
      )`;
    ensured = true;
  }
  return sql;
}

function rowToInquiry(r: Record<string, unknown>): Inquiry {
  return {
    id: String(r.id),
    name: String(r.name),
    company: (r.company as string) ?? "",
    phone: (r.phone as string) ?? "",
    email: String(r.email),
    message: String(r.message),
    status: r.status as InquiryStatus,
    createdAt: new Date(r.created_at as string).toISOString(),
    reply: (r.reply as string) ?? undefined,
    repliedAt: r.replied_at ? new Date(r.replied_at as string).toISOString() : undefined,
  };
}

/* ---------------------------- JSON file backend ---------------------------- */

const DATA_DIR = path.join(process.cwd(), "data");
const FILE = path.join(DATA_DIR, "inquiries.json");

async function readAll(): Promise<Inquiry[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf-8")) as Inquiry[];
  } catch {
    return [];
  }
}
async function writeAll(list: Inquiry[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(list, null, 2), "utf-8");
}

/* ------------------------------- Public API -------------------------------- */

export async function listInquiries(): Promise<Inquiry[]> {
  if (useDb) {
    const sql = await db();
    const rows = await sql`SELECT * FROM inquiries ORDER BY created_at DESC`;
    return rows.map(rowToInquiry);
  }
  const all = await readAll();
  return all.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function createInquiry(input: NewInquiry): Promise<Inquiry> {
  const inquiry: Inquiry = {
    id: randomUUID(),
    name: input.name.trim(),
    company: input.company?.trim() ?? "",
    phone: input.phone.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
    status: "new",
    createdAt: new Date().toISOString(),
  };

  if (useDb) {
    const sql = await db();
    await sql`
      INSERT INTO inquiries (id, name, company, phone, email, message, status, created_at)
      VALUES (${inquiry.id}, ${inquiry.name}, ${inquiry.company}, ${inquiry.phone},
              ${inquiry.email}, ${inquiry.message}, ${inquiry.status}, ${inquiry.createdAt})`;
    return inquiry;
  }

  const all = await readAll();
  all.push(inquiry);
  await writeAll(all);
  return inquiry;
}

export async function updateInquiryStatus(id: string, status: InquiryStatus): Promise<boolean> {
  if (useDb) {
    const sql = await db();
    const rows = await sql`UPDATE inquiries SET status = ${status} WHERE id = ${id} RETURNING id`;
    return rows.length > 0;
  }
  const all = await readAll();
  const idx = all.findIndex((i) => i.id === id);
  if (idx === -1) return false;
  all[idx].status = status;
  await writeAll(all);
  return true;
}

export async function saveReply(id: string, reply: string): Promise<boolean> {
  const repliedAt = new Date().toISOString();
  if (useDb) {
    const sql = await db();
    const rows = await sql`
      UPDATE inquiries SET reply = ${reply.trim()}, replied_at = ${repliedAt}, status = 'responded'
      WHERE id = ${id} RETURNING id`;
    return rows.length > 0;
  }
  const all = await readAll();
  const idx = all.findIndex((i) => i.id === id);
  if (idx === -1) return false;
  all[idx].reply = reply.trim();
  all[idx].repliedAt = repliedAt;
  all[idx].status = "responded";
  await writeAll(all);
  return true;
}

export async function deleteInquiry(id: string): Promise<boolean> {
  if (useDb) {
    const sql = await db();
    const rows = await sql`DELETE FROM inquiries WHERE id = ${id} RETURNING id`;
    return rows.length > 0;
  }
  const all = await readAll();
  const next = all.filter((i) => i.id !== id);
  if (next.length === all.length) return false;
  await writeAll(next);
  return true;
}
