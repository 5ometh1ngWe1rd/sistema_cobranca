import AlertProvider from "@/context/alert";
import cn from "@/lib/tailwind/cn";
import "./globals.css";

import localFont from "next/font/local";
//import { Geist, Geist_Mono } from "next/font/google";
import type { Metadata } from "next";

//const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

//const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const geistSans = localFont({
  src: "./public/fonts/Geist-Regular.woff2",
});

export const metadata: Metadata = {
  title: "Gestão de Demandas e Agenda Empresarial",
  description: "Centralize demandas, tarefas, prazos e compromissos da sua empresa.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; modals: React.ReactNode }>) {
  return (
    <html>
      <body
        className={cn([
          `${geistSans} antialiase max-h-full max-w-full overflow-hidden border-neutral bg-primary-background text-foreground`,
        ])}
      >
        <AlertProvider>{children}</AlertProvider>
      </body>
    </html>
  );
}
