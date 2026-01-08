import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wheel of Life",
  description: "Simple Wheel of Life for TDD practice",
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
