import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import { ModalProvider } from "@/context/ModalContext";
import { BookingModal } from "@/components/BookingModal";
import { GlobalScissor } from "@/components/GlobalScissor"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ClassicCut | The OS for Modern Salons",
  description: "Join 5,000+ top-tier salons using ClassicCut.",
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
          
          {/* --- FIXED UI LAYER (MUST BE OUTSIDE SMOOTH SCROLL) --- */}
          {/* These elements stay pinned to the screen/viewport */}
          
          <GlobalScissor />  {/* Z-Index: 50 (Overlay) */}
          
          <Navbar />         {/* Z-Index: 50 (Navigation) */}
          
          <BookingModal />   {/* Z-Index: 70 (Popup) */}


          {/* --- SCROLLABLE CONTENT LAYER --- */}
          {/* Only the page content should be smoothed */}
          <SmoothScroll>
            {children}
          </SmoothScroll>

        </ModalProvider>
      </body>
    </html>
  );
}