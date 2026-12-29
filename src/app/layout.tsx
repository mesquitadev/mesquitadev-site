import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/Providers";
import { RevealRoot } from "@/components/RevealRoot";
import "./globals.css";

export const metadata: Metadata = {
  title: "Paulo Mesquita — Senior Software Engineer",
  description:
    "Senior Software Engineer | Java, Spring Boot, arquitetura de software, microsserviços, Kubernetes e AWS.",
  authors: [{ name: "Paulo Mesquita" }],
  openGraph: {
    title: "Paulo Mesquita — Senior Software Engineer",
    description:
      "Senior Software Engineer | Java, Spring Boot, arquitetura de software, microsserviços, Kubernetes e AWS.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary",
    title: "Paulo Mesquita — Senior Software Engineer",
    description:
      "Senior Software Engineer | Java, Spring Boot, arquitetura de software, microsserviços, Kubernetes e AWS.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#08101a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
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
