import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abdou Lahad Niang — Électromécanicien · CAO-DAO & Maintenance Industrielle",
  description:
    "Portfolio professionnel d'Abdou Lahad Niang, Électromécanicien spécialisé en conception mécanique CAO-DAO (SolidWorks, AutoCAD, Tekla Structures), maintenance industrielle et suivi de projets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground selection:bg-[#D97706]/15 selection:text-[#14181F]">
        {children}
      </body>
    </html>
  );
}
