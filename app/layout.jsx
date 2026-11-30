import "./globals.css";

export const metadata = {
  title: "Pixora — A design studio with a spark",
  description: "Design subscriptions for everyone. Pause or cancel anytime.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
