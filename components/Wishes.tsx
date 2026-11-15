"use client";

import { useEffect, useState, type FormEvent } from "react";

type Wish = { name: string; msg: string; at: number };
const KEY = "wedding-wishes";

function load(): Wish[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

// Wishes are stored in this browser only. Swap load/save for an API route + database to share them.
export default function Wishes({ notify }: { notify: (m: string) => void }) {
  const [wishes, setWishes] = useState<Wish[]>([]);

  useEffect(() => setWishes(load()), []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const next = [{ name: String(f.get("name")), msg: String(f.get("msg")), at: Date.now() }, ...wishes];
    setWishes(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
    form.reset();
    notify("Thank you for your wishes!");
  };

  return (
    <>
      <form className="card form reveal" onSubmit={submit}>
        <label>
          Name
          <input name="name" required placeholder="Your name" />
        </label>
        <label>
          Message
          <textarea name="msg" rows={3} required placeholder="Your wishes" />
        </label>
        <button className="btn" type="submit">
          Send Wishes
        </button>
      </form>
      <ul className="wish-list">
        {wishes.length === 0 ? (
          <li className="muted">Be the first to send your wishes.</li>
        ) : (
          wishes.map((w) => (
            <li key={w.at}>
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
