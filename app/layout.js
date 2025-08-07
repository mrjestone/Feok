import { OrderProvider } from "./context/OrderContext";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Feok",
  description: "First version of feok",
  icons: {
    icon: "/logo_svgs/rounded/cropped-W_withoutSlogan.svg", // Set the logo as favicon
  },
  manifest: "/manifest.json", // Link to the manifest file
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="description" content="First version of feok" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <OrderProvider> {children}</OrderProvider>
      </body>
    </html>
  );
}
