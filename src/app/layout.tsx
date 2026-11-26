import type { Metadata } from "next";
import type { ReactNode } from "react";
import { weddingConfig } from "@/config/wedding";
import { fontVariableClassName } from "@/lib/fonts";
import "./globals.css";

const couple = `${weddingConfig.couple.groom.firstName.en} & ${weddingConfig.couple.bride.firstName.en}`;
const title = `${couple} Wedding Invitation`;

export const metadata: Metadata = {
  title,
  description: `Premium Telugu wedding invitation for ${couple} — Friday, 4 December 2026, 08:30 AM IST · P.M. Convention, Karimnagar.`,
  openGraph: {
    title,
    description: `Join us for the wedding of ${couple} on Friday, 4 December 2026 at P.M. Convention, Karimnagar.`,
    type: "website",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={fontVariableClassName}>
      <body className="min-h-dvh antialiased">
        {children}
      </body>
    </html>
  );
}
