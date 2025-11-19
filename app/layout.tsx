import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ThemeProvider } from "./providers";
import { AuthProvider } from "@/components/auth/auth-provider";
import { FloatingAssistant } from "@/components/ai/floating-assistant";
import { Analytics } from "@/components/analytics";
import { StructuredData } from "@/components/seo/structured-data";
import { defaultMetadata } from "./metadata";

const inter = Inter({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <StructuredData />
      </head>
      <body className={inter.className}>
        <ThemeProvider>
          <AuthProvider>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
              <FloatingAssistant />
            </div>
          </AuthProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
