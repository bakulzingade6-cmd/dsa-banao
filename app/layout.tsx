import "./globals.css";

export const metadata = {
  title: "AlgoQuest",
  description: "Master the building blocks of efficient software.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}