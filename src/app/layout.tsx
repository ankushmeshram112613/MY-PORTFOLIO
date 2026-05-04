import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/store/StoreProvider";
import { FlyCompanion } from "@/components/ui/FlyCompanion";

export const metadata: Metadata = {
  title: "Ankush Meshram â€” Full-Stack Developer",
  description:
    "Full-stack developer specializing in MERN stack, React Native, and high-end digital experiences.",
  keywords: ["portfolio", "developer", "fullstack", "MERN", "React Native"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Instrument+Serif:ital@0;1&family=Montserrat:wght@100;200;300;400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <StoreProvider>
          <FlyCompanion />
          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
