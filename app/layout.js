import "./globals.css";

export const metadata = {
  title: "Em construção | TabNews",
  description: "Estamos neste exato momento reconstruindo o TabNews.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
