import { db } from "@/lib/db";

export async function GET() {
  try {
    const pool = await db();
    await pool.query("SELECT 1");
    return Response.json({ ok: true, db: "ok" });
  } catch (e) {
    console.error("Healthcheck:", e);
    return Response.json({ ok: false, db: "error" }, { status: 503 });
  }
}