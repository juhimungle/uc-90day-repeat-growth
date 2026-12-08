import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Urban Company 90-Day Repeat Growth | Consumer Growth Case Study & AI MVP",
  description:
    "NextLeap PM Fellowship Graduation Project: Customer-side AI Discovery Engine, 90-Day Repeat Metric Decomposition, Primary Research, AI Evidence Log, and Deployed Home-Care MVP.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-900">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
