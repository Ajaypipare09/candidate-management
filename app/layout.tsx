import "./globals.css";

export const metadata = {
  title: "Candidate Management",
  description: "Next.js CRUD Mini App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-200">
        <main className="max-w-4xl mx-auto p-6">
          <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
            Candidate Management
          </h1>
          {children}
        </main>
      </body>
    </html>
  );
}
