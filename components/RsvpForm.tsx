"use client";

import type { FormEvent } from "react";

type Props = { defaultName?: string; couple: string; whatsapp: string };

export default function RsvpForm({ defaultName, couple, whatsapp }: Props) {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text =
      `RSVP — ${couple}\n\nName: ${f.get("name")}\nAttendance: ${f.get("attend")}` +
      `\nGuests: ${f.get("count")}\nWishes: ${f.get("msg") || "-"}`;
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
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
      <button className="btn" type="submit">
        Send RSVP via WhatsApp
      </button>
    </form>
  );
}
