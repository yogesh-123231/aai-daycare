/**
 * Root layout: fonts, navbar and footer wrapped around every page.
 */
import { Baloo_2, Mukta } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DonateModal from "@/components/DonateModal";
import MotionProvider from "@/components/motion/MotionProvider";
import "./globals.css";

// Both fonts also support Devanagari, ready for a Marathi version.
const head = Baloo_2({ variable: "--font-head", subsets: ["latin", "devanagari"] });
const body = Mukta({
  variable: "--font-body",
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: { default: "Aai Day Care Sanstha, Pen", template: "%s | Aai Day Care" },
  description:
    "Education, therapy and vocational training for children with intellectual disabilities in Pen, Raigad.",
  icons: {
    icon: "/media/2021/06/logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable} antialiased`}>
      <body>
        <MotionProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <DonateModal />
        </MotionProvider>
      </body>
    </html>
  );
}
