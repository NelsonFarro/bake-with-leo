import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dmsans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bake with Leo | Custom Cakes & Pastries in Mumbai",
  description: "Custom cakes, pastries, and cupcakes delivered across Mumbai. Birthdays, weddings, anniversaries — every occasion, every flavour. Order from Leo today.",
  keywords: ["custom cake Mumbai", "cake delivery Mumbai", "birthday cake Mumbai", "wedding cake Mumbai", "Leo baker Mumbai"],
  openGraph: {
    title: "Bake with Leo",
    description: "Custom cakes & pastries delivered across Mumbai",
    url: "https://bakewithleo.com",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="font-sans min-h-full flex flex-col grain-bg">{children}</body>
    </html>
  );
}

