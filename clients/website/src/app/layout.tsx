import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { cn } from "bokman-ui/util";
import "./global.css";

const interSans = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Macro Terminal",
  description: "Compare economies and currencies, follow central banks and track U.S. economic signals.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn(interSans.variable, "h-full antialiased")}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
