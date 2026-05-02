import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormFill Pro – Smart Autofill for Repetitive Applications",
  description:
    "Manage multiple autofill profiles for job applications and grant forms. Context-aware suggestions save hours of repetitive typing."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="a5fa157d-d206-4129-9725-28560ad4047d"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
