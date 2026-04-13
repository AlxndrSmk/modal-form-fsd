import type { Metadata } from "next";
import { Geist_Mono, Wix_Madefor_Text } from "next/font/google";
import "./globals.css";

const wixMadeforText = Wix_Madefor_Text({
  subsets: ["latin"],
  variable: "--font-wix-madefor-text",
  weight: "variable",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "modal-form-fsd",
  description: "User create flow",
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <html
      lang="en"
      className={`${wixMadeforText.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
};

export default RootLayout;
