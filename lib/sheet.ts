// Talks to the Google Apps Script web app (google-apps-script/Code.gs)
import { invitation } from "./config";

export type Wish = { name: string; msg: string; at: number };

export const sheetUrl = invitation.sheetUrl;

/** Add one row to the sheet. Resolves to false if it was not saved. */
export async function saveToSheet(type: "rsvp" | "wish", data: Record<string, string>): Promise<boolean> {
  try {
    // a URL-encoded body needs no CORS preflight, which Apps Script cannot answer
    const res = await fetch(sheetUrl, {
      method: "POST",
      body: new URLSearchParams({ ...data, type }),
      keepalive: true,
    });
    return (await res.json()).ok === true;
  } catch {
    return false;
  }
}

export async function loadWishes(): Promise<Wish[] | null> {
  try {
    const data = await (await fetch(sheetUrl)).json();
    return data.ok ? data.wishes : null;
  } catch {
    return null;
  }
}
