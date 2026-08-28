import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'LMS Platform',
  description: 'Learn and track courses built with Next.js and Strapi',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}