import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import SideNavBar from "@/components/SideNavBar";
import TopAppBar from "@/components/TopAppBar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AquaFacture | Water Management & Billing SaaS",
  description: "Real-time water utility billing, subscription analytics, and infrastructure oversight.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-on-surface bg-surface">
        <AppProvider>
          {/* Sidebar Navigation */}
          <SideNavBar />
          
          {/* Main Content Area */}
          <div className="ml-64 min-h-screen flex flex-col bg-surface print:m-0 print:p-0">
            {/* Header Toolbar */}
            <TopAppBar />
            
            {/* Page Canvas */}
            <main className="flex-1 print:m-0 print:p-0">
              {children}
            </main>
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
