import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Jae Lee — jaequery.dev",
  description:
    "Jae Lee. I make ideas ship. Founder of Nobrainer Labs, builder and CTO for 20 years.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jetbrainsMono.className} flex min-h-dvh flex-col justify-between bg-background px-6 py-8 text-[14px] leading-[1.7] text-foreground min-[601px]:p-10`}
      >
        {children}
      </body>
    </html>
  );
}
