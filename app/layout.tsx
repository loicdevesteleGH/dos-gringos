import type { Metadata } from "next";

import { CookieConsent } from "@/components/cookie-consent";
import { MotionProvider } from "@/components/motion";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dos-gringos.be"),
  title: {
    default: "Dos Gringos",
    template: "%s"
  },
  icons: {
    icon: "/images/dos-gringos/logo.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl-BE">
      <body>
        <MotionProvider>{children}</MotionProvider>
        <CookieConsent />
      </body>
    </html>
  );
}
