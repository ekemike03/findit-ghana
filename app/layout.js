import "./globals.css";

export const metadata = {
  title: "FindIt Ghana | We Search. You Save Time.",
  description: "A personal research and sourcing service that helps people find products, schools, jobs, houses, suppliers and services.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
