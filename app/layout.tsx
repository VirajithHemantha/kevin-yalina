import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat, Pinyon_Script } from "next/font/google";
import { invitation } from "@/lib/config";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-script" });
const sans = Montserrat({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-sans" });

const couple = invitation.coupleNames;

export const metadata: Metadata = {
  title: `${couple} — Wedding Invitation`,
  description: `You are invited to the wedding of ${couple}.`,
  openGraph: {
    title: `The Wedding of ${couple}`,
    description: "You have received a special invitation. Open to view details.",
    images: [invitation.heroPhoto],
  },
};

export const viewport: Viewport = { themeColor: "#5b3f8a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${script.variable} ${sans.variable}`}>
      <body className="locked">{children}</body>
    </html>
  );
}
