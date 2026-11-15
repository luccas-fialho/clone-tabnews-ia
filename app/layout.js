import "./globals.css";

export const metadata = {
  title: "Em construção | TabNews",
  description: "Estamos neste exato momento reconstruindo o TabNews.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          rel="preconnect"
          href="https://www.tabnews.com.br"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://www.tabnews.com.br" />
      </head>
      <body>{children}</body>
    </html>
  );
}
