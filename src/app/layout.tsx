import type { Metadata } from "next";
import { Outfit, Barlow } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-heading" });
const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body"
});

export const metadata: Metadata = {
  title: "Swede Photo Navigator",
  description: "Premium kitchen project photo manager",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${barlow.variable}`}>
        <div style={{ display: 'flex', minHeight: '100vh' }}>
          <Sidebar />
          <main style={{ flex: 1, marginLeft: '280px', width: 'calc(100% - 280px)' }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
