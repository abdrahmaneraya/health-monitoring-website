import "@/styles/globals.css";

import { type Metadata } from "next";
import { Geist } from "next/font/google";

import { Header } from "@/components/header";
import { Toaster } from "@/components/ui/sonner";
import { getServerSession } from "@fullauth/next/helpers";
import { SessionProvider } from "@fullauth/react";

export const metadata: Metadata = {
  title: "Vital Track",
  description: "Log and Track you health vitals with ease.",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await getServerSession(process.env.FULLAUTH_SECRET!);
  return (
    <html lang="en" className={`${geist.variable}`}>
      <body>
        <SessionProvider session={session}>
          <Toaster />
          <Header />
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
