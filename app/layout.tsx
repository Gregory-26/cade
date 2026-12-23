import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/motion/motion-provider";
import "./globals.css";

const redHat = Red_Hat_Display({ subsets: ["latin"], variable: "--font-red-hat", preload: false });

const redHatMono = Red_Hat_Mono({
  subsets: ["latin"],
  variable: "--font-red-hat-mono",
  preload: false,
});

export const metadata: Metadata = { title: "Cadê" };

export const viewport: Viewport = { themeColor: "#14181a" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={[redHat.variable, redHatMono.variable].join(" ")}
    >
      <body>
        <a
          href="#conteudo"
          className="sr-only z-[100] rounded-md bg-primary px-4 py-3 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Pular para o conteúdo
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
