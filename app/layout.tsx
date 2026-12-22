import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TA Notes | Project Documentation Workspace",
  description:
    "A personal workspace to manage projects, document development methodologies, track tasks, and organize technical knowledge.",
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
