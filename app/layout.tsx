import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RemoteStart - Remote & Hybrid Jobs for Students",
  description: "Find 100% remote and hybrid opportunities designed for students and starters in the Netherlands",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
