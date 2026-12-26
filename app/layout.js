import "./globals.css";
import localFont from "next/font/local";

const mirano = localFont({
  src: "./fonts/Mirano.ttf",
  variable: "--font-mirano",
  display: "swap",
});

export const metadata = {
  title: "NicheTube",
  description: "How peak is your feed?",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={mirano.variable}>
      <body>{children}</body>
    </html>
  );
}