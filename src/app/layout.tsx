import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'FURNITECH Furnishers - Quality Furniture & Home Decor',
  description: 'Discover stylish and functional furniture at FURNITECH Furnishers. Offering in-store shopping, pickup, and delivery of high-quality sofa sets, dining sets, and more.',
  openGraph: {
    "title": "FURNITECH Furnishers - Quality Furniture & Home Decor",
    "description": "Discover stylish and functional furniture at FURNITECH Furnishers. Offering in-store shopping, pickup, and delivery of high-quality sofa sets, dining sets, and more.",
    "url": "https://furnitech.com",
    "siteName": "FURNITECH Furnishers",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/cafe-with-coffee-tables-cosy-sofas-plants-shelves_140725-7785.jpg",
        "alt": "Luxurious living room with stylish furniture"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "FURNITECH Furnishers - Quality Furniture & Home Decor",
    "description": "Discover stylish and functional furniture at FURNITECH Furnishers. Offering in-store shopping, pickup, and delivery of high-quality sofa sets, dining sets, and more.",
    "images": [
      "http://img.b2bpic.net/free-photo/cafe-with-coffee-tables-cosy-sofas-plants-shelves_140725-7785.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${dmSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
