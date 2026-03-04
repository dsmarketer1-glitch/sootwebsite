import './globals.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollAnimator from './components/ScrollAnimator';

export const metadata = {
  title: 'School of Odd Thinkers | Digital Marketing Institute India',
  description: 'Learn digital marketing with real tools, live projects, and placement support. 3-month programs, sprint courses, AI tool certifications. 94% placement rate. Enroll today.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ScrollAnimator />
        <a href="https://wa.me/919999999999" className="whatsapp-bubble" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">💬</a>
      </body>
    </html>
  );
}
