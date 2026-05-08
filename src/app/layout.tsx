import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/Providers";
import { RevealRoot } from "@/components/RevealRoot";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paulo Mesquita — Senior Software Engineer · Tech Lead",
  description:
    "Engenheiro de software sênior e Tech Lead — Java, Spring, React, microsserviços e cloud.",
  authors: [{ name: "Paulo Mesquita" }],
  openGraph: {
    title: "Paulo Mesquita — Senior Software Engineer · Tech Lead",
    description:
      "Engenheiro de software sênior e Tech Lead — Java, Spring, React, microsserviços e cloud.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Paulo Mesquita — Senior Software Engineer · Tech Lead",
    description:
      "Engenheiro de software sênior e Tech Lead — Java, Spring, React, microsserviços e cloud.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08101a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-theme="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>
          {children}
          <RevealRoot />
        </Providers>
      </body>
    </html>
  );
}
