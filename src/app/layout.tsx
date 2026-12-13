import "./globals.css";

export const metadata = {
  title: "Fake Business - Next.js Example",
  description: "A fake business website built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-light text-dark min-h-screen">{children}</body>
    </html>
  );
}