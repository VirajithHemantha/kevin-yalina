"use client";

import { useState, type FormEvent } from "react";
import { saveToSheet } from "@/lib/sheet";

type Props = { defaultName?: string; notify: (m: string) => void };

export default function RsvpForm({ defaultName, notify }: Props) {
  const [sending, setSending] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setSending(true);
    const saved = await saveToSheet("rsvp", {
      name: String(f.get("name")),
      attend: String(f.get("attend")),
      count: String(f.get("count")),
      msg: String(f.get("msg") || ""),
    });
    setSending(false);
    // leave the answers in the form so the guest can try again
    if (!saved) return notify("Could not send. Please try again.");
    form.reset();
    notify("Thank you, your RSVP has been received!");
  };

  return (
    <form className="card form reveal" onSubmit={submit}>
      <label>
        Name
        <input name="name" required placeholder="Your full name" defaultValue={defaultName} />
      </label>
      <label>
        Attendance
        <select name="attend" required>
          <option value="Attending">Joyfully attending</option>
          <option value="Not attending">Regretfully unable to attend</option>
        </select>
      </label>
      <label>
        Number of guests
        <select name="count">
          {[1, 2, 3, 4].map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <label>
        Wishes
        <textarea name="msg" rows={3} placeholder="Write your wishes for the couple" />
      </label>
      <button className="btn" type="submit" disabled={sending}>
        {sending ? "Sending…" : "Send RSVP"}
      </button>
    </form>
  );
}
