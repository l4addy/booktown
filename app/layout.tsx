import "./globals.css";
export const metadata = { title: "Booktown", description: "Livraria online" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
