import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { IDENTITY } from "@/lib/data";

export const metadata: Metadata = {
  title: {
    default: `${IDENTITY.name} — ${IDENTITY.role}`,
    template: `%s | ${IDENTITY.name}`,
  },
  description: IDENTITY.tagline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Navbar />
        <main style={{ flex: 1 }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
