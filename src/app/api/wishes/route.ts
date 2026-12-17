import { NextRequest, NextResponse } from "next/server";
import { getClient, genId, ensureTables } from "@/lib/migrate";

/**
 * JEMBATAN UCAPAN → TABEL RSVP (struktur NGUNDUH-MANTU).
 *
 * Frontend undangan ini punya satu form gabungan (RSVP + ucapan) yang
 * memakai endpoint /api/wishes. Struktur database NGUNDUH-MANTU menyimpan
 * SEMUA data itu di satu tabel "Rsvp":
 *   attendance = "hadir" | "tidak" | "ragu"
 *   count      = jumlah tamu
 *   message    = ucapan (NULL kalau cuma RSVP tanpa ucapan)
 *
 * Jadi endpoint ini cukup memetakan:
 *   GET  → ambil baris Rsvp yang punya message (daftar ucapan).
 *   POST → INSERT ke Rsvp; attendance kosong dipetakan ke "ragu".
 * Tidak ada tabel "Wish" — desain frontend tetap 100% sama.
 */

/** GET /api/wishes — daftar ucapan dari tabel Rsvp. */
export async function GET() {
  try {
    const client = getClient();
    await ensureTables(client);
    const result = await client.execute(
      "SELECT id, name, attendance, count, message, createdAt FROM Rsvp WHERE message IS NOT NULL AND TRIM(message) != '' ORDER BY createdAt DESC LIMIT 100"
    );
    await client.close();
    const wishes = result.rows.map((r) => ({
      id: String(r.id),
      name: String(r.name),
      message: String(r.message),
      attendance: r.attendance === null ? "" : String(r.attendance),
      guests: Number(r.count ?? 1),
      time: String(r.createdAt),
    }));
    return NextResponse.json({ ok: true, wishes });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { ok: false, error: msg, hint: "Jalankan /api/setup dulu." },
      { status: 500 }
    );
  }
}

/** POST /api/wishes — simpan RSVP + ucapan ke tabel Rsvp.
 *  Body frontend: { name, attendance: "hadir"|"tidak"|"", guests: "1"|"2"..., message }
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    if (!name) {
      return NextResponse.json(
        { ok: false, error: "Nama wajib diisi." },
        { status: 400 }
      );
    }

    const attendanceRaw =
      typeof body?.attendance === "string" ? body.attendance.trim().toLowerCase() : "";
    const attendance = ["hadir", "tidak", "ragu"].includes(attendanceRaw)
      ? attendanceRaw
      : "ragu";

    // Frontend kirim guests sebagai string ("1".."5") — parse & clamp 1..5.
    const guestsNum =
      typeof body?.guests === "number"
        ? body.guests
        : parseInt(String(body?.guests ?? "1"), 10);
    const count = Number.isFinite(guestsNum)
      ? Math.max(1, Math.min(5, Math.floor(guestsNum)))
      : 1;

    const message =
      typeof body?.message === "string" && body.message.trim()
        ? body.message.trim().slice(0, 500)
        : null;

    const client = getClient();
    await ensureTables(client);
    const id = genId();
    await client.execute({
      sql: 'INSERT INTO Rsvp (id, name, attendance, count, message, createdAt) VALUES (?, ?, ?, ?, ?, ?)',
      args: [id, name, attendance, count, message, new Date().toISOString()],
    });
    await client.close();

    return NextResponse.json({
      ok: true,
      wish: { id, name, attendance, count, message },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json(
      { ok: false, error: msg, hint: "Jalankan /api/setup dulu." },
      { status: 500 }
    );
  }
}
