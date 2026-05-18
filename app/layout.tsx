import './globals.css';

export const metadata = {
  title: 'MALU IMPORT',
  description: 'Empresa de importaciones y distribución',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
