import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gopal Krishna Basudevan | A New Beginning",
  description:
    "Gopal Krishna Basudevan — software engineer building meaningful digital experiences, fintech solutions and technology for a better tomorrow.",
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
