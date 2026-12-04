import type { Metadata } from "next";
import "../globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { fontVariables } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Checkout | TumiraThumela",
  robots: { index: false },
};

export default function CheckoutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider dynamic>
      <html lang="en-ZA" className={fontVariables}>
        <body className="bg-paper">{children}</body>
      </html>
    </ClerkProvider>
  );
}
