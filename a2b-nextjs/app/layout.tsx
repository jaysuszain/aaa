import "./globals.css";

export const metadata = {
  title: "A2B (About2Be)",
  description: "Map your path from who you are to who you're about to be.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-white to-slate-100 text-slate-900">
        {children}
      </body>
    </html>
  );
}
