import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Grupo Turim | Insumos e Cereais",
  description:
    "Representação comercial de produtos agrícolas, prestação de serviços, assessoria na atividade agrícola, comércio de cereais e transportes.",
  icons: {
    icon: "/turim-icon.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
