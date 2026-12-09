import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "WENORAQ — Where better living begins", template: "%s | WENORAQ" },
  description: "A smarter operating system for PGs, hostels and co-living spaces. Manage residents, rooms, operations and everyday experiences from one platform.",
  applicationName: "WENORAQ",
  openGraph: { title: "WENORAQ — Where better living begins", description: "One platform for managing places, people and everyday living.", siteName: "WENORAQ", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}