import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Load the font
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",       
});

export const metadata = {
  title: "SchoolCompass",
  description: "The best school finding app in all over india",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} antialiased max-w-[1600px] mx-auto`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}