import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GlobalCart | Global Marketplace",
  description: "Discover products and connect with independent sellers around the world."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
