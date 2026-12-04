import type { Metadata, Viewport } from "next";
import "../globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import Navbar from "@/components/layout/Navbar";
import SecondaryNav from "@/components/layout/SecondaryNav";
import DrawerMenu from "@/components/layout/DrawerMenu";
import CartDrawer from "@/components/layout/CartDrawer";
import LocationModal from "@/components/layout/LocationModal";
import Footer from "@/components/layout/Footer";
import MobileTabBar from "@/components/layout/MobileTabBar";
import { getAllCategories } from "@/lib/cms-client";
import { fontVariables } from "@/lib/fonts";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL ?? "https://shop.tumirathumela.com"),
  title: {
    default: "TumiraThumela | Shop South Africa & Zimbabwe, delivered",
    template: "%s | TumiraThumela",
  },
  description:
    "Groceries, electronics, home and beauty, delivered across South Africa and into Zimbabwe. See prices in ZAR or USD and track every order.",
  applicationName: "TumiraThumela",
  openGraph: {
    type: "website",
    siteName: "TumiraThumela",
    locale: "en_ZA",
  },
};

export const viewport: Viewport = {
  themeColor: "#0E5A4E",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const categories = await getAllCategories();

  return (
    <ClerkProvider dynamic>
      <html lang="en-ZA" className={fontVariables}>
        <body>
          <div className="flex min-h-screen flex-col bg-paper pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
            <Navbar categories={categories} />
            <SecondaryNav categories={categories} />
            <main id="main-content" className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>

          <MobileTabBar />
          <DrawerMenu categories={categories} />
          <CartDrawer />
          <LocationModal />
        </body>
      </html>
    </ClerkProvider>
  );
}
