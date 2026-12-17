"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Check,
  Copy,
  Eye,
  Link2,
  Loader2,
  MessageCircle,
  Pencil,
  Plus,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { WEDDING_DATA } from "@/lib/wedding-data";

type Guest = {
  id: string;
  code: string;
  name: string;
};

/** Template pesan WhatsApp per tamu. {name} & {link} di-replace. */
function buildWaMessage(name: string, link: string): string {
  return `Assalamualaikum Wr. Wb.

Dengan memohon Rahmat Dan Ridha Allah SWT, Dan tanpa mengurangi rasa hormat kami, melalui media sosial ini, kami "Indi & Hendrik" mengundang Bapak/Ibu/Sdr/i ${name} untuk hadir di acara pernikahan kami.

Silakan buka undangan digital kami:
${link}

Wassalamualaikum Wr. Wb.`;
}

export default function GuestManager() {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  // Form tambah tunggal
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [adding, setAdding] = useState(false);

  // Form bulk
  const [bulkText, setBulkText] = useState("");
  const [bulkAdding, setBulkAdding] = useState(false);
  const [bulkResult, setBulkResult] = useState<{
    added: number;
    errors: string[];
  } | null>(null);

  // Edit inline
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  // Konfirmasi hapus
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [confirmDeleteAll, setConfirmDeleteAll] = useState(false);

  // Feedback salin
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copiedIds, setCopiedIds] = useState<Set<string>>(new Set());

  // Toast mini
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);

  const [origin, setOrigin] = useState("");

  const showToast = useCallback((msg: string, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 2600);
  }, []);

  const fetchGuests = useCallback(async () => {
    try {
      const res = await fetch("/api/guests");
      const data = await res.json();
      if (res.ok && data.ok) {
        // API NGUNDUH-MANTU balikin `rows`; versi lama `guests` — terima dua-duanya.
        setGuests(data.rows || data.guests || []);
        setFetchError("");
      } else {
        setFetchError(data.error || "Gagal memuat daftar tamu.");
      }
    } catch {
      setFetchError("Gagal memuat daftar tamu.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setOrigin(window.location.origin);
    fetchGuests();
  }, [fetchGuests]);

  const guestLink = (code: string) => `${origin}/?to=${encodeURIComponent(code)}`;

  const bulkNames = useMemo(
    () =>
      bulkText
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean),
    [bulkText]
  );

  const copyToClipboard = async (
    text: string,
    key: string,
    guestId?: string,
    label = "Teks"
  ) => {
    let success = false;
    try {
      await navigator.clipboard.writeText(text);
      success = true;
    } catch {
      // fallback textarea hack
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        success = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        success = false;
      }
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((k) => (k === key ? null : k)), 2000);
    if (success) {
      if (guestId) {
        setCopiedIds((prev) => new Set(prev).add(guestId));
      }
      showToast(`${label} disalin`);
    } else {
      showToast("Clipboard diblokir browser. Salin manual dari kotak teks.", false);
    }
  };

  const addGuest = async () => {
    if (!name.trim() || adding) return;
    setAdding(true);
    try {
      const res = await fetch("/api/guests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), code: code.trim() }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setName("");
        setCode("");
        showToast(`Tamu "${data.guest.name}" ditambahkan`);
        fetchGuests();
      } else {
        showToast(data.error || "Gagal menambah tamu.", false);
      }
    } catch {
      showToast("Gagal menambah tamu.", false);
    } finally {
      setAdding(false);
    }
  };

  const addBulk = async () => {
    if (bulkNames.length === 0 || bulkAdding) return;
    setBulkAdding(true);
    setBulkResult(null);
    try {
      const res = await fetch("/api/guests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          guests: bulkNames.map((n) => ({ name: n })),
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setBulkResult({ added: data.added, errors: data.errors || [] });
        setBulkText("");
        showToast(`${data.added} tamu ditambahkan`);
        fetchGuests();
      } else {
        showToast(data.error || "Gagal menambah tamu.", false);
      }
    } catch {
      showToast("Gagal menambah tamu.", false);
    } finally {
      setBulkAdding(false);
    }
  };

  const startEdit = (g: Guest) => {
    setEditingId(g.id);
    setEditName(g.name);
    setConfirmingId(null);
  };

  const saveEdit = async () => {
    if (!editingId || !editName.trim() || savingEdit) return;
    setSavingEdit(true);
    try {
      const res = await fetch(`/api/guests?id=${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: editName.trim() }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setEditingId(null);
        showToast("Nama tamu diperbarui");
        fetchGuests();
      } else {
        showToast(data.error || "Gagal memperbarui tamu.", false);
      }
    } catch {
      showToast("Gagal memperbarui tamu.", false);
    } finally {
      setSavingEdit(false);
    }
  };

  const deleteGuest = async (id: string) => {
    try {
      const res = await fetch(`/api/guests?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setConfirmingId(null);
        showToast("Tamu dihapus");
        fetchGuests();
      } else {
        showToast("Gagal menghapus tamu.", false);
      }
    } catch {
      showToast("Gagal menghapus tamu.", false);
    }
  };

  const deleteAll = async () => {
    try {
      await Promise.all(guests.map((g) => fetch(`/api/guests?id=${g.id}`, { method: "DELETE" })));
      setConfirmDeleteAll(false);
      setCopiedIds(new Set());
      showToast("Semua tamu dihapus");
      fetchGuests();
    } catch {
      showToast("Gagal menghapus tamu.", false);
    }
  };

  const copyCount = copiedIds.size;

  return (
    <main className="bg-warm-gradient min-h-screen relative">
      <div className="pointer-events-none fixed inset-0 opacity-80 bg-radial-overlay" />

      {/* Toast mini */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#111827] px-5 py-2.5 text-[12px] text-white shadow-xl">
          {toast.msg}
        </div>
      )}

      <div className="relative mx-auto w-full max-w-[560px] px-5 py-12 sm:py-16">
        {/* ── Header ── */}
        <div className="glass-card rounded-[34px] px-7 py-10 text-center">
          <p className="section-label">Kelola Tamu Undangan</p>
          <p className="heading-serif mt-4 text-[32px] leading-[1.1] font-light">
            Daftar Tamu
          </p>
          <p className="heading-serif mt-1 text-[20px] text-black/60 font-light">
            {WEDDING_DATA.couple.bride.firstName} &amp;{" "}
            {WEDDING_DATA.couple.groom.firstName}
          </p>
          <p className="mt-4 text-[12px] leading-6 text-black/55 font-light">
            Tambahkan nama tamu, salin link atau pesan undangan, lalu bagikan
            lewat WhatsApp. Setiap tamu akan melihat namanya di cover undangan.
          </p>
          <a
            href="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-5 py-2 text-[11px] tracking-[0.2em] uppercase text-black/60 transition hover:bg-white hover:text-[#8B6F47]"
          >
            <Eye className="h-3.5 w-3.5" />
            Lihat Undangan
          </a>
        </div>

        {/* ── Statistik ── */}
        <div className="glass-card mt-6 flex items-center justify-between rounded-[24px] px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8B6F47]/10">
              <Users className="h-5 w-5 text-[#8B6F47]" />
            </div>
            <div>
              <p className="text-[13px] font-medium text-[#374151]">
                {guests.length} Tamu Terdaftar
              </p>
              <p className="text-[11px] text-black/45">
                {copyCount > 0
                  ? `${copyCount} pesan sudah disalin`
                  : "Belum ada pesan yang disalin"}
              </p>
            </div>
          </div>
          {guests.length > 0 && (
            <button
              onClick={() => {
                if (confirmDeleteAll) {
                  deleteAll();
                } else {
                  setConfirmDeleteAll(true);
                  setTimeout(() => setConfirmDeleteAll(false), 4000);
                }
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] tracking-[0.14em] uppercase transition ${
                confirmDeleteAll
                  ? "bg-red-600 text-white"
                  : "border border-black/10 bg-white/70 text-black/50 hover:text-red-600"
              }`}
            >
              <Trash2 className="h-3 w-3" />
              {confirmDeleteAll ? "Yakin?" : "Hapus Semua"}
            </button>
          )}
        </div>

        {/* ── Tambah tamu ── */}
        <div className="glass-card mt-6 rounded-[24px] p-6">
          <p className="section-label text-[10px]">Tambah Tamu Baru</p>
          <div className="mt-4 space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addGuest()}
                placeholder="Nama lengkap tamu (mis. Budi Santoso)"
                className="rounded-xl border-black/10 bg-white/70 focus:ring-[#8B6F47]/30"
              />
              <button
                onClick={addGuest}
                disabled={adding || !name.trim()}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#111827] px-5 py-2.5 text-[11px] tracking-[0.2em] uppercase text-white transition hover:scale-[1.02] disabled:opacity-50"
              >
                {adding ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Plus className="h-3.5 w-3.5" />
                )}
                Tambah
              </button>
            </div>
            <p className="text-[11px] text-black/40">
              Kode link otomatis dibuat dari nama. Link tamu:{" "}
              <span className="text-black/60">.../?to=budi-santoso</span>
            </p>
          </div>
        </div>

        {/* ── Tambah banyak tamu ── */}
        <div className="glass-card mt-4 rounded-[24px] p-6">
          <p className="section-label text-[10px]">
            Tambah Sekaligus (Bulk)
          </p>
          <Textarea
            value={bulkText}
            onChange={(e) => setBulkText(e.target.value)}
            placeholder={"Satu nama per baris, contoh:\nBudi Santoso\nSiti Aminah\nKeluarga Besar Pak Dedi"}
            rows={4}
            className="mt-4 resize-none rounded-xl border-black/10 bg-white/70 focus:ring-[#8B6F47]/30"
          />
          <div className="mt-3 flex items-center justify-between">
            <p className="text-[11px] text-black/45">
              {bulkNames.length > 0
                ? `${bulkNames.length} nama terdeteksi`
                : "Tempel daftar nama dari catatan atau WhatsApp"}
            </p>
            <button
              onClick={addBulk}
              disabled={bulkAdding || bulkNames.length === 0}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#8B6F47] px-4 py-2 text-[11px] tracking-[0.18em] uppercase text-white transition hover:scale-[1.02] disabled:opacity-50"
            >
              {bulkAdding ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Plus className="h-3.5 w-3.5" />
              )}
              Tambah Semua
            </button>
          </div>
          {bulkResult && (
            <div className="mt-3 rounded-xl border border-[#8B6F47]/20 bg-[#8B6F47]/5 px-4 py-2.5 text-[12px] text-[#8B6F47]">
              {bulkResult.added} tamu berhasil ditambahkan
              {bulkResult.errors.length > 0 &&
                `, ${bulkResult.errors.length} baris dilewati`}
            </div>
          )}
        </div>

        {/* ── Daftar tamu ── */}
        <div className="mt-8">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-black/15" />
            <p className="section-label">
              Semua Tamu ({guests.length})
            </p>
            <span className="h-px w-10 bg-black/15" />
          </div>

          {loading ? (
            <div className="mt-6 flex items-center justify-center py-10">
              <Loader2 className="h-5 w-5 animate-spin text-[#8B6F47]" />
            </div>
          ) : fetchError ? (
            <div className="glass-card mt-6 rounded-[24px] p-6 text-center text-[13px] text-red-600">
              {fetchError}
            </div>
          ) : guests.length === 0 ? (
            <div className="glass-card mt-6 rounded-[24px] p-8 text-center">
              <p className="text-[13px] text-black/50 font-light">
                Belum ada tamu terdaftar. Tambahkan tamu pertama di atas.
              </p>
            </div>
          ) : (
            <div className="mt-5 flex max-h-[520px] flex-col gap-3 overflow-y-auto pr-1">
              {guests.map((g) => {
                const link = guestLink(g.code);
                const isEditing = editingId === g.id;
                return (
                  <div
                    key={g.id}
                    className="glass-card-strong rounded-2xl p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                          copiedIds.has(g.id)
                            ? "bg-green-100 text-green-700"
                            : "bg-[#8B6F47]/10 text-[#8B6F47]"
                        }`}
                      >
                        {copiedIds.has(g.id) ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Users className="h-4 w-4" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        {isEditing ? (
                          <div className="flex flex-col gap-2">
                            <Input
                              value={editName}
                              onChange={(e) => setEditName(e.target.value)}
                              onKeyDown={(e) =>
                                e.key === "Enter" && saveEdit()
                              }
                              className="rounded-lg border-black/10 bg-white/80 text-[13px] focus:ring-[#8B6F47]/30"
                              autoFocus
                            />
                            <div className="flex gap-2">
                              <button
                                onClick={saveEdit}
                                disabled={savingEdit || !editName.trim()}
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#111827] px-3.5 py-1.5 text-[10px] tracking-[0.16em] uppercase text-white disabled:opacity-50"
                              >
                                {savingEdit ? (
                                  <Loader2 className="h-3 w-3 animate-spin" />
                                ) : (
                                  <Check className="h-3 w-3" />
                                )}
                                Simpan
                              </button>
                              <button
                                onClick={() => setEditingId(null)}
                                className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-3.5 py-1.5 text-[10px] tracking-[0.16em] uppercase text-black/50"
                              >
                                <X className="h-3 w-3" />
                                Batal
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <p className="truncate text-[14px] font-medium text-[#374151]">
                              {g.name}
                            </p>
                            <p className="mt-0.5 truncate text-[11px] text-black/40">
                              <span className="text-[#8B6F47]">?to={g.code}</span>
                              {origin && (
                                <span className="ml-1.5">{link}</span>
                              )}
                            </p>
                          </>
                        )}
                      </div>
                      {!isEditing && (
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            onClick={() => startEdit(g)}
                            aria-label={`Edit ${g.name}`}
                            className="flex h-8 w-8 items-center justify-center rounded-full text-black/40 transition hover:bg-black/5 hover:text-[#8B6F47]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirmingId === g.id) {
                                deleteGuest(g.id);
                              } else {
                                setConfirmingId(g.id);
                                setTimeout(
                                  () =>
                                    setConfirmingId((c) =>
                                      c === g.id ? null : c
                                    ),
                                  4000
                                );
                              }
                            }}
                            aria-label={`Hapus ${g.name}`}
                            className={`flex h-8 items-center justify-center rounded-full px-2 text-[10px] uppercase tracking-[0.12em] transition ${
                              confirmingId === g.id
                                ? "bg-red-600 text-white"
                                : "w-8 text-black/40 hover:bg-black/5 hover:text-red-600"
                            }`}
                          >
                            {confirmingId === g.id ? (
                              "Yakin?"
                            ) : (
                              <Trash2 className="h-3.5 w-3.5" />
                            )}
                          </button>
                        </div>
                      )}
                    </div>

                    {!isEditing && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          onClick={() =>
                            copyToClipboard(link, `link-${g.id}`, undefined, "Link undangan")
                          }
                          className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-3.5 py-1.5 text-[10px] tracking-[0.16em] uppercase text-black/60 transition hover:bg-white hover:text-[#8B6F47]"
                        >
                          {copiedKey === `link-${g.id}` ? (
                            <Check className="h-3 w-3 text-green-600" />
                          ) : (
                            <Link2 className="h-3 w-3" />
                          )}
                          Salin Link
                        </button>
                        <button
                          onClick={() =>
                            copyToClipboard(
                              buildWaMessage(g.name, link),
                              `wa-${g.id}`,
                              g.id,
                              `Pesan WhatsApp untuk ${g.name}`
                            )
                          }
                          className="inline-flex items-center gap-1.5 rounded-full border border-green-600/30 bg-green-600/10 px-3.5 py-1.5 text-[10px] tracking-[0.16em] uppercase text-green-700 transition hover:bg-green-600 hover:text-white"
                        >
                          {copiedKey === `wa-${g.id}` ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            <MessageCircle className="h-3 w-3" />
                          )}
                          Salin Pesan WA
                        </button>
                        <a
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/70 px-3.5 py-1.5 text-[10px] tracking-[0.16em] uppercase text-black/60 transition hover:bg-white hover:text-[#8B6F47]"
                        >
                          <Eye className="h-3 w-3" />
                          Preview
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {guests.length > 0 && (
            <p className="mt-4 text-center text-[11px] text-black/40 font-light">
              Klik &ldquo;Salin Pesan WA&rdquo; lalu tempel ke chat WhatsApp
              tamu yang bersangkutan.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
