import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Skills Bahrain - Shaping Bahrain's Future Workforce",
  description:
    "Skills Bahrain is an initiative under the Labor Fund Tamkeen, dedicated to unlocking the full potential of Bahrain's human capital through data analytics and strategic workforce development.",
  keywords:
    "Skills Bahrain, workforce development, career guidance, Bahrain jobs, professional training, labor market intelligence",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased font-sans`}>
        {children}
      </body>
    </html>
  );
}
