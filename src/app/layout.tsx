import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Corelato | Learning, organized",
  description: 
    "Corelato is an all-in-one learning platform for notes, flashcards, study sessions, progress tracking, and more.",
};

export default function RootLayout({
  children, 
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}