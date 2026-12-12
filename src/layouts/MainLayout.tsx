import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { FloatingContact } from '../components/FloatingContact';

export function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);
    // Los metadatos SEO (title, description, canonical...) los gestiona <SeoManager /> en App.tsx
  }, [pathname]);

  return (
    <div className="bg-bmq-black text-bmq-ivory min-h-screen font-sans selection:bg-bmq-gold selection:text-bmq-black">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      {/* La clave cierra el menú al cambiar de página. */}
      <FloatingContact key={pathname} />
    </div>
  );
}
