import './globals.css';
import { Raleway } from 'next/font/google';
import Navbar from '@/components/layout/Navbar';
import { sitio } from '@/data/contenido';

const raleway = Raleway({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-raleway',
  display: 'swap',
});

export const metadata = {
  title: sitio.titulo,
  description: sitio.descripcion,
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={raleway.variable}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
