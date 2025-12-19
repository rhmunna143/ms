import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Munna : Smrity | Anniversary webpage",
  description: "20 December 2024",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
