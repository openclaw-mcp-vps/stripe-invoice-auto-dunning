import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Stripe Invoice Auto-Dunning | Automate Failed Payment Recovery",
  description: "Automatically retry failed Stripe payments, send personalized dunning emails, and recover lost revenue with smart scheduling and a real-time dashboard."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="499da46e-fe8f-4bab-a1b2-552a40bbe3eb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
