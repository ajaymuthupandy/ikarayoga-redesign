import type { Metadata } from "next";
import { Antic_Didone } from "next/font/google";
import "./globals.css";

const didone = Antic_Didone({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-logo" });

export const metadata: Metadata = {
  title: "Ikara Yoga | Ashtanga Yoga in Lombok",
  description:
    "The first traditional Ashtanga Yoga studio & retreat in Lombok, Indonesia. Mysore style classes, retreats and intensives with an SYC-authorised teacher.",
  icons: { icon: "/img/logo.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={didone.variable}>
      <body>{children}</body>
    </html>
  );
}
