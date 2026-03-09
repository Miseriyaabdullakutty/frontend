import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AuraLuxe Elite | High-Precision AI Career Intelligence",
  description: "The premier AI-powered recruitment ecosystem for the modern elite professional.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <main>{children}</main>
        <div className="glow-mesh" />
      </body>
    </html>
  );
}
