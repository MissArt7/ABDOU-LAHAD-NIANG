import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Abdou Lahad Niang — Électromécanicien · CAO-DAO & Maintenance Industrielle",
  description:
    "Portfolio professionnel d'Abdou Lahad Niang, Électromécanicien spécialisé en conception mécanique CAO-DAO (SolidWorks, AutoCAD, Tekla Structures), maintenance industrielle et suivi de projets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-white text-[#132529] selection:bg-[#C9FA8E] selection:text-[#132529]">
        {children}
      </body>
    </html>
  );
}
