import type { Metadata } from "next";
import "./globals.css";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "ANN GLOBAL CORP | Indonesian Products, Global Opportunities",
  description: "An Indonesia-based international trading company connecting Indonesian products with global markets.",
  metadataBase: new URL("https://anntglobalcorp.vercel.app"),
  openGraph: {
    title: "ANN GLOBAL CORP",
    description: "Connecting Indonesian products to global markets.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteShell>{children}</SiteShell></body></html>;
}
