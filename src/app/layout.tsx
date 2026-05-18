import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

// Layout Components
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ParticleBackground from "@/components/layout/ParticleBackground";
import CursorGlow from "@/components/layout/CursorGlow";
import ScrollProgress from "@/components/layout/ScrollProgress";
import LoadingScreen from "@/components/layout/LoadingScreen";
import AIChatbot from "@/components/features/AIChatbot";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "Sampath Kumar | AI/ML Engineer & Full Stack Developer",
  description: "Portfolio of Ponduru Sampath Kumar - AI/ML Engineer, Full Stack Developer, and GenAI Enthusiast studying at NIT Durgapur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased min-h-screen bg-bg-primary text-text-primary selection:bg-neon-purple/30 selection:text-neon-cyan`}>
        <LoadingScreen />
        <ScrollProgress />
        <CursorGlow />
        <ParticleBackground />
        
        <div className="flex flex-col min-h-screen relative z-10">
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
        
        <AIChatbot />
      </body>
    </html>
  );
}
