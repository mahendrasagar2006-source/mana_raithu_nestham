import type { Metadata } from "next";
import { Geist, Noto_Sans_Telugu } from "next/font/google";
import { connection } from "next/server";
import "../globals.css";

export const instant = false;

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const notoTelugu = Noto_Sans_Telugu({
  subsets: ["telugu"],
  variable: "--font-noto-telugu",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Admin | Mana Raithu Nestham",
    template: "%s | Admin | Mana Raithu Nestham",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default async function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();

  return (
    <html
      lang="en"
      className={`${geist.variable} ${notoTelugu.variable} h-full`}
    >
      <body className="min-h-full bg-warm-ivory font-sans text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
