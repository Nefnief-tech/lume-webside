import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lume — Experience Love in Three Dimensions",
  description: "A revolutionary dating app featuring photorealistic 3D profiles, AI-powered identity verification, and privacy-first design.",
  keywords: ["dating", "3D dating", "photogrammetry", "identity verification", "privacy-first dating", "AI matching"],
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased noise-overlay">
        {children}
      </body>
    </html>
  );
}
