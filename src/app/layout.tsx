import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "All Leads | Syncbari",
  description: "Manage and track all your leads across channels.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
