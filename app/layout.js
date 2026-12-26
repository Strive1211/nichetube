import "./globals.css";

export const metadata = {
  title: "NicheTube",
  description: "Discover how niche your YouTube viewing habits are.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}