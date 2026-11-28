import { notFound } from "next/navigation";
import Invitation from "@/components/Invitation";
import { cleanName, displayName } from "@/lib/guest";

// Personalised invitation: /Sanjaya?p=mr → "Mr. Sanjaya"
export default async function GuestPage({
  params,
  searchParams,
}: {
  params: Promise<{ guest: string }>;
  searchParams: Promise<{ p?: string | string[] }>;
}) {
  const { guest } = await params;
  const { p } = await searchParams;

  let name = guest;
  try {
    name = decodeURIComponent(guest);
  } catch {
    // a hand-typed "%" in the address: show it as it is
  }
  // browsers ask for files like /favicon.ico; those are not guests
  if (/\.(ico|png|jpe?g|svg|webp|txt|xml|json|webmanifest|map|js|css|mp3|php)$/i.test(name)) notFound();

  const prefix = Array.isArray(p) ? p[0] : p;
  return <Invitation guest={displayName(cleanName(name), prefix) || undefined} />;
}
