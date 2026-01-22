import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import { ModalProvider } from "@/context/ModalContext";
import { BookingModal } from "@/components/BookingModal";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ClassicCut | The OS for Modern Salons",
  description: "Join 5,000+ top-tier salons using ClassicCut to automate bookings, payments, and staff management.",
  icons: {
    icon: '/favicon.ico', // You can replace this file in /public folder later
  },
  openGraph: {
    title: "ClassicCut | Smart Salon Ecosystem",
    description: "Upgrade your salon business today.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ModalProvider>
          <SmoothScroll>
            <Navbar />
            <BookingModal />
            {children}
          </SmoothScroll>
        </ModalProvider>
      </body>
    </html>
  );
}