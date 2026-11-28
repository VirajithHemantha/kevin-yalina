import type { Metadata } from "next";
import LinkGenerator from "@/components/LinkGenerator";
import { invitation } from "@/lib/config";
import "./admin.css";

export const metadata: Metadata = {
  title: `Invitation Links — ${invitation.coupleNames}`,
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <LinkGenerator />;
}
