import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sony WH-1000XM6 | Silence, Perfected",
  description: "Flagship wireless noise cancelling headphones re-engineered for a world that never stops. Experience 8K audio precision, custom drivers, and 12-mic adaptive ANC.",
  keywords: ["Sony WH-1000XM6", "Noise Cancelling Headphones", "Wireless Audio", "Sony Audio", "High-Res Audio", "Flagship Headphones"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#050505] text-[#f5f5f7] antialiased selection:bg-[#0050ff]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
