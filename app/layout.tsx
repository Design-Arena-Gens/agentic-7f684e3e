export const metadata = {
  title: "1969 ? A Cinematic Economic Snapshot",
  description:
    "A documentary-style interactive visualization of 1969 macroeconomic themes.",
};

import "./globals.css";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="grain-overlay" />
        <div className="vignette-overlay" />
        {children}
      </body>
    </html>
  );
}

