import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'LMS Platform',
  description: 'Simple LMS built with Next.js and Strapi',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}