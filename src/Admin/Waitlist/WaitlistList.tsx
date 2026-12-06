// src/Admin/Waitlist/WaitlistList.tsx
// Who asked for an invite before there was an account.
// GET /admin/waitlist is the whole surface: newest first, paged, read only.

import { useCallback, useEffect, useState } from "react";
import { adminService } from "../../services/adminService";
import { getErrorMessage } from "../../utils/apiError";
import type { WaitlistSignup } from "../../types/waitlist";
import styles from "./WaitlistList.module.css";

const formatDate = (iso?: string | null): string =>
  iso
    ? new Date(iso).toLocaleString("en-NG", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

const roleLabel = (role: string): string => {
  switch (role) {
    case "BUYER":
      return "brand";
    case "MAKER":
      return "maker";
    case "BOTH":
      return "both";
    default:
      return "unsure";
  }
};

const toCsv = (rows: WaitlistSignup[]): string => {
  const escape = (value: string | null): string =>
    `"${(value ?? "").replace(/"/g, '""')}"`;
  const header = ["email", "role_interest", "source", "whatsapp", "note", "created_at"];
  const lines = rows.map((row) =>
    [
      escape(row.email),
      escape(row.roleInterest),
      escape(row.source),
      escape(row.whatsapp ?? null),
      escape(row.note),
      escape(row.createdAt),
    ].join(","),
  );
  return [header.join(","), ...lines].join("\r\n");
};

const WaitlistList = () => {
  const [rows, setRows] = useState<WaitlistSignup[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const page = await adminService.listWaitlist({ size: 100 });
      setRows(page.content);
      setTotal(page.totalElements);
    } catch (err) {
      setError(getErrorMessage(err, "Failed to load the waitlist."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const download = () => {
    const blob = new Blob([toCsv(rows)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `brutige-waitlist-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const buyers = rows.filter((row) => row.roleInterest === "BUYER" || row.roleInterest === "BOTH").length;
  const makers = rows.filter((row) => row.roleInterest === "MAKER" || row.roleInterest === "BOTH").length;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Waitlist</h1>
          <p className={styles.subtitle}>
            {total} {total === 1 ? "person has" : "people have"} asked for an invite
            {total > rows.length ? ` — showing the newest ${rows.length}` : ""}.
          </p>
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.button}
            onClick={() => void load()}
            disabled={loading}
          >
            {loading ? "Refreshing…" : "Refresh"}
          </button>
          <button
            type="button"
            className={styles.button}
            onClick={download}
            disabled={rows.length === 0}
          >
            Download CSV
          </button>
        </div>
      </header>

      <div className={styles.summary}>
        <span>
          <strong>{buyers}</strong> on the brand side
        </span>
        <span>
          <strong>{makers}</strong> on the maker side
        </span>
        <span>
          <strong>{rows.filter((row) => row.source === "makers").length}</strong> from the makers page
        </span>
      </div>

      {error ? (
        <div className={styles.error}>
          <p>{error}</p>
          <button type="button" className={styles.button} onClick={() => void load()}>
            Try again
          </button>
        </div>
      ) : loading && rows.length === 0 ? (
        <div className={styles.empty}>Loading the list…</div>
      ) : rows.length === 0 ? (
        <div className={styles.empty}>
          No one has joined yet. The form lives on the landing page and on the makers page.
        </div>
      ) : (
        <div className={styles.list}>
          {rows.map((row) => (
            <div key={row.id} className={styles.row}>
              <div className={styles.rowIdentity}>
                <span className={styles.rowName}>{row.email}</span>
                <span className={styles.badge} style={{ backgroundColor: "#111827" }}>
                  {roleLabel(row.roleInterest)}
                </span>
              </div>
              <div className={styles.rowMeta}>
                <span>joined {formatDate(row.createdAt)}</span>
                <span>via {row.source}</span>
                {row.whatsapp ? <span>WhatsApp {row.whatsapp}</span> : null}
                {row.note ? <span>“{row.note}”</span> : null}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WaitlistList;
