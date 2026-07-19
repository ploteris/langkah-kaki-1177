import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Langkah Kaki - Sepatu Lokal Berkualitas",
  description: "Brand sepatu lokal Indonesia dengan desain modern dan minimalis untuk setiap langkahmu.",
  keywords: ["sepatu lokal", "sepatu Indonesia", "brand lokal", "fashion Indonesia"],
  authors: [{ name: "Langkah Kaki" }],
  openGraph: {
    title: "Langkah Kaki - Sepatu Lokal Berkualitas",
    description: "Brand sepatu lokal Indonesia dengan desain modern dan minimalis.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}