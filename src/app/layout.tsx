import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Acervo Fitoterapia - Plantas Medicinais e Fitoterápicos",
  description:
    "O maior acervo digital de fitoterapia do Brasil. Descubra plantas medicinais, seus benefícios, indicações, contraindicações e formas de uso. Conhecimento ancestral com embasamento científico.",
  keywords:
    "fitoterapia, plantas medicinais, ervas medicinais, medicina natural, fitoterápicos, chás medicinais, saúde natural",
  authors: [{ name: "Acervo Fitoterapia" }],
  openGraph: {
    title: "Acervo Fitoterapia - Plantas Medicinais e Fitoterápicos",
    description:
      "O maior acervo digital de fitoterapia do Brasil. Descubra plantas medicinais, seus benefícios e formas de uso.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen flex flex-col bg-gradient-to-b from-green-50/30 to-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
