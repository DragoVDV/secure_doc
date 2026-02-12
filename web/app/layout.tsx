import type { Metadata } from "next";
import localFont from "next/font/local";
import "./theme.css";

const primaryFont = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--typeface-primary",
  weight: "100 900",
});
const monoFont = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--typeface-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Protected File Portal",
  description: "Ephemeral secure document access",
};

export default function ApplicationLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${primaryFont.variable} ${monoFont.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
