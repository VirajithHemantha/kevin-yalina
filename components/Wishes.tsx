"use client";

import { useEffect, useState, type FormEvent } from "react";
import { loadWishes, saveToSheet, sheetUrl, type Wish } from "@/lib/sheet";

const KEY = "wedding-wishes";

function load(): Wish[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

type Props = { notify: (m: string) => void; defaultName?: string };

// With a sheetUrl in lib/config.ts wishes are shared by all guests; without one they stay in this browser.
export default function Wishes({ notify, defaultName }: Props) {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!sheetUrl) return setWishes(load());
    loadWishes().then((saved) => {
      // keep anything the guest sent while the list was still loading
      if (saved) setWishes((now) => [...now.filter((w) => !saved.some((s) => s.name === w.name && s.msg === w.msg)), ...saved]);
    });
  }, []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const wish = { name: String(f.get("name")), msg: String(f.get("msg")), at: Date.now() };

    if (sheetUrl) {
      setSending(true);
      const saved = await saveToSheet("wish", { name: wish.name, msg: wish.msg });
      setSending(false);
      // leave the text in the form so the guest can try again
      if (!saved) return notify("Could not send. Please try again.");
    } else {
      try {
        localStorage.setItem(KEY, JSON.stringify([wish, ...wishes]));
      } catch {}
    }

    setWishes((now) => [wish, ...now]);
    form.reset();
    notify("Thank you for your wishes!");
  };

  return (
    <>
      <form className="card form reveal" onSubmit={submit}>
        <label>
          Name
          <input name="name" required maxLength={80} placeholder="Your name" defaultValue={defaultName} />
        </label>
        <label>
          Message
          <textarea name="msg" rows={3} required maxLength={1000} placeholder="Your wishes" />
        </label>
        <button className="btn" type="submit" disabled={sending}>
          {sending ? "Sending…" : "Send Wishes"}
        </button>
      </form>
      <ul className="wish-list">
        {wishes.length === 0 ? (
          <li className="muted">Be the first to send your wishes.</li>
        ) : (
          wishes.map((w, i) => (
            <li key={`${w.at}-${wishes.length - i}`}>
              <b>{w.name}</b>
              <time>{new Date(w.at).toLocaleString()}</time>
              <p>{w.msg}</p>
            </li>
          ))
        )}
      </ul>
    </>
  );
}
