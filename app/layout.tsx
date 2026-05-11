import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "ClipMind AI - Intelligent Audio Processing",
  description: "AI-powered audio transcription, highlight detection, and smart compilation for content creators",
  keywords: ["AI", "audio", "transcription", "podcast", "content creation", "highlight"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans`}>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "rgba(0, 0, 0, 0.8)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(168, 85, 247, 0.3)",
                color: "#fff",
                borderRadius: "12px",
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}