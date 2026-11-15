import Invitation from "@/components/Invitation";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ to?: string | string[] }>;
}) {
  const { to } = await searchParams;
  const guest = Array.isArray(to) ? to[0] : to;
  return <Invitation guest={guest?.trim() || undefined} />;
}
