import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FROTHES — The Atelier",
  description: "Explore the FROTHES clothing collection for men, women and kids.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
