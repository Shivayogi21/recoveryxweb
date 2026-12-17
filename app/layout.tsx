
import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";
import Header from "./src/components/header";
import Footer from "./src/components/footer";

export const metadata: Metadata = {
  title: {
    default: "RecoveryX | Resolve. Recover. Rebuild.",
    template: "%s | RecoveryX",
  },
  description:
    "RecoveryX supports banks, NBFCs and fintechs with structured, transparent and compliance-first collection and recovery solutions.",
  keywords: [
    "RecoveryX",
    "Loan Recovery",
    "Debt Collection",
    "Bank Recovery Services",
    "NBFC Collection Services",
    "Tele-calling Recovery",
    "Field Recovery",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased">
        <Header />

        <main className="flex-1">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
