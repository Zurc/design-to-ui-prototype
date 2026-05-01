import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "design-to-ui Prototype - Figma to Tailwind Design System",
  description: "Testing design token sync workflow with Partner themes",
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
  );
}
