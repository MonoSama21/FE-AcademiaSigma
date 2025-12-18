import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({ 
  weight: ['400', '600', '700'],
  subsets: ["latin"],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Academia Sigma | Preparación Preuniversitaria de Excelencia",
  description: "Academia preuniversitaria líder en preparación para el ingreso a las mejores universidades del país. Excelencia académica garantizada.",
  keywords: "academia preuniversitaria, preparación universitaria, ingreso universidad, cursos preuniversitarios",
  authors: [{ name: "Academia Sigma" }],
  creator: "Academia Sigma",
  publisher: "Academia Sigma",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: "https://academiasigma.edu.pe",
    title: "Academia Sigma - Preparación Preuniversitaria",
    description: "Líder en preparación preuniversitaria con los mejores resultados de ingreso",
    siteName: "Academia Sigma",
  },
  twitter: {
    card: "summary_large_image",
    title: "Academia Sigma",
    description: "Preparación preuniversitaria de excelencia",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
