import { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { useLocation } from 'react-router-dom';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isDarkHero = ['/', '/services'].includes(location.pathname);

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-white">
      <Navbar />
      <main className={`flex-grow ${isDarkHero ? '' : 'pt-20'}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
