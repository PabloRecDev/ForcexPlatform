import { Instrument_Serif, Poppins } from 'next/font/google';
import { GeistSans } from 'geist/font/sans';
import './globals.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-poppins',
});

export const metadata = {
  title: 'ForceX · Academia para Guardia Civil',
  description: 'Preparación inteligente para Guardia Civil',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${GeistSans.variable} ${instrumentSerif.variable} ${poppins.variable}`}
    >
      <body className={GeistSans.className}>{children}</body>
    </html>
  );
}
