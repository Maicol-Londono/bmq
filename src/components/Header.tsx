import { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

interface NavLeaf {
  name: string;
  href: string;
}
interface NavGroup {
  name: string;
  items: NavLeaf[];
}
type NavItem = NavLeaf | NavGroup;

/** Opción del menú con submenú desplegable (escritorio). Se abre con el cursor, con clic o con el teclado. */
function NavDropdown({ group, pathname }: { group: NavGroup; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = group.items.some((item) => item.href === pathname);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={`flex items-center gap-1.5 whitespace-nowrap text-[0.65rem] tracking-[0.15em] font-medium transition-colors duration-300 relative ${
          active || open ? 'text-bmq-gold' : 'text-bmq-ivory/70 hover:text-bmq-ivory'
        }`}
      >
        {group.name}
        <ChevronDown size={12} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        <span className={`absolute -bottom-1 left-0 h-[1px] bg-bmq-gold transition-all duration-300 ${active || open ? 'w-full' : 'w-0'}`}></span>
      </button>
      {open && (
        <div className="absolute left-1/2 top-full -translate-x-1/2 pt-5">
          <ul className="min-w-[14rem] list-none m-0 p-0 py-2 bg-bmq-charcoal border border-white/10 shadow-2xl">
            {group.items.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  onClick={() => setOpen(false)}
                  className={`block px-5 py-3 text-[0.65rem] tracking-[0.15em] font-medium uppercase transition-colors duration-300 ${
                    pathname === item.href ? 'text-bmq-gold' : 'text-bmq-ivory/70 hover:text-bmq-ivory hover:bg-white/5'
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDataOpen, setMobileDataOpen] = useState(false);
  const { pathname } = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Check initial scroll position
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]); // Also re-evaluate when path changes

  const navLinks: NavItem[] = [
    { name: 'INICIO', href: '/' },
    { name: 'PROTECCIÓN', href: '/proteccion' },
    { name: 'COBERTURAS', href: '/coberturas' },
    { name: 'PROCEDIMIENTOS', href: '/procedimientos' },
    { name: 'NOSOTROS', href: '/nosotros' },
    { name: 'CONTACTO', href: '/contacto' },
    {
      name: 'POLÍTICA DE DATOS',
      items: [
        { name: 'Política de datos', href: '/politica-de-tratamiento-de-datos' },
        { name: 'Aviso de privacidad', href: '/aviso-de-privacidad' },
      ],
    },
  ];

  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-700 ${
        isScrolled || pathname !== '/' ? 'bg-bmq-black/95 backdrop-blur-md border-b border-white/5 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.5)]' : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center group">
          <img 
            src="/images/logos/BMQ_H-D-T.png" 
            alt="BMQ - Blindaje Médico Quirúrgico" 
            className="bmq-navbar-logo transition-opacity duration-300 group-hover:opacity-80"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center space-x-8">
          {navLinks.map((link) => 'items' in link ? (
            <NavDropdown key={link.name} group={link} pathname={pathname} />
          ) : (
            <Link 
              key={link.name} 
              to={link.href}
              className={`text-[0.65rem] tracking-[0.15em] font-medium transition-colors duration-300 relative group ${
                pathname === link.href ? 'text-bmq-gold' : 'text-bmq-ivory/70 hover:text-bmq-ivory'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-[1px] bg-bmq-gold transition-all duration-300 ${
                pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </Link>
          ))}
          
          <div className="flex items-center pl-6 border-l border-white/10">
            <Link 
              to="/solicitar-cobertura"
              className="text-xs tracking-widest font-medium border border-white/20 px-6 py-2.5 hover:bg-bmq-ivory hover:text-bmq-black transition-all duration-300"
            >
              SOLICITAR COBERTURA
            </Link>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="xl:hidden text-bmq-ivory"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-bmq-charcoal border-b border-white/5 py-6 px-6 shadow-2xl xl:hidden"
          >
            <nav className="flex flex-col space-y-6">
              {navLinks.map((link) => 'items' in link ? (
                <div key={link.name}>
                  <button
                    type="button"
                    aria-expanded={mobileDataOpen}
                    onClick={() => setMobileDataOpen((o) => !o)}
                    className={`flex items-center gap-2 text-sm tracking-widest transition-colors duration-300 ${
                      link.items.some((item) => item.href === pathname) ? 'text-bmq-gold' : 'text-bmq-ivory/80 hover:text-bmq-ivory'
                    }`}
                  >
                    {link.name}
                    <ChevronDown size={14} className={`transition-transform duration-300 ${mobileDataOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileDataOpen && (
                    <div className="mt-5 ml-1 pl-4 border-l border-white/10 flex flex-col space-y-5">
                      {link.items.map((item) => (
                        <Link
                          key={item.href}
                          to={item.href}
                          className={`text-sm tracking-widest uppercase transition-all duration-300 ${
                            pathname === item.href ? 'text-bmq-gold' : 'text-bmq-ivory/80 hover:text-bmq-ivory hover:pl-2'
                          }`}
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link 
                  key={link.name} 
                  to={link.href}
                  className={`text-sm tracking-widest transition-all duration-300 ${
                    pathname === link.href ? 'text-bmq-gold' : 'text-bmq-ivory/80 hover:text-bmq-ivory hover:pl-2'
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-6 border-t border-white/10 flex flex-col">
                <Link 
                  to="/solicitar-cobertura"
                  className="text-xs tracking-widest font-medium border border-white/20 px-6 py-4 text-center hover:bg-bmq-ivory hover:text-bmq-black transition-all duration-300"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  SOLICITAR COBERTURA
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
