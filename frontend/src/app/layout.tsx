import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paper2Any | OrkaJS",
  description: "Multimodal document processing with image understanding",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 dark:bg-slate-950 min-h-screen">
        {children}
      </body>
    </html>
  );
}
