
import type { Metadata } from "next";
import "./globals.css";

import { AuthProvider } from "@/context/AuthContext";

export const metadata: Metadata = {
  title: "Mentor Student Platform",
  description: "Connect mentors and students",
};

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en">
      <body>
      <AuthProvider>
        {children}
      </AuthProvider>
      </body>
      </html>
  );
}
