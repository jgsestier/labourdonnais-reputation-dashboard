import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Labourdonnais Reputation Dashboard",
  description: "Interactive online reputation dashboard for Labourdonnais Waterfront Hotel.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
