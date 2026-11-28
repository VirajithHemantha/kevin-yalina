"use client";

import { useRef, useState, type FormEvent } from "react";
import { invitation as inv } from "@/lib/config";
import { cleanName, displayName, guestLink, PREFIXES, type PrefixKey } from "@/lib/guest";

const message = (name: string, link: string) => `Dear ${name} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${inv.groom.short} & ${inv.bride.short}`;

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // clipboard API is unavailable on plain http (e.g. opening the dev server from a phone)
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

export default function LinkGenerator() {
  const [prefix, setPrefix] = useState<PrefixKey>("mr");
  const [name, setName] = useState("");
  const [result, setResult] = useState<{ link: string; text: string } | null>(null);
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const guest = cleanName(name);

  const generate = (e: FormEvent) => {
    e.preventDefault();
    if (!guest) return;
    const link = guestLink(window.location.origin, guest, prefix);
    setResult({ link, text: message(displayName(guest, prefix), link) });
  };

  const copy = async (text: string, done: string) => {
    setToast((await copyText(text)) ? done : "Could not copy. Please copy it by hand.");
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2200);
  };

  return (
    <div className="admin">
      <div className="admin-card">
        <h1 className="script">{inv.coupleNames}</h1>
        <p className="eyebrow">Invitation link generator</p>

        <form className="form" onSubmit={generate}>
          <label>
            Prefix
            <select
              value={prefix}
              onChange={(e) => {
                setPrefix(e.target.value as PrefixKey);
                setResult(null); // the old link no longer matches the fields
              }}
            >
              {PREFIXES.map((p) => (
                <option key={p.key} value={p.key}>
                  {p.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Guest name
            <input
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setResult(null);
              }}
              placeholder="e.g. Sanjaya"
              maxLength={80}
              autoComplete="off"
              required
            />
          </label>

          {guest && <p className="admin-greeting">Dear {displayName(guest, prefix)} ❤️</p>}

          <button className="btn" type="submit" disabled={!guest}>
            Generate Link
          </button>
        </form>

        {result && (
          <div className="admin-result">
            <p className="admin-label">Invitation link</p>
            <a className="admin-link" href={result.link} target="_blank" rel="noopener noreferrer">
              {result.link}
            </a>
            <p className="admin-label">Message preview</p>
            <pre className="admin-message">{result.text}</pre>
          </div>
        )}

        <div className="admin-actions">
          <button
            className="btn btn-small btn-silver"
            type="button"
            disabled={!result}
            onClick={() => result && copy(result.link, "Link copied!")}
          >
            Copy Link Only
          </button>
          <button
            className="btn btn-small"
            type="button"
            disabled={!result}
            onClick={() => result && copy(result.text, "Message copied!")}
          >
            Copy Full Message
          </button>
        </div>
      </div>

      <div className={`toast${toast ? " show" : ""}`} role="status">
        {toast}
      </div>
    </div>
  );
}
