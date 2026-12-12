import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { FacebookIcon, InstagramIcon } from './SocialIcons';
import { FACEBOOK_URL, INSTAGRAM_URL, WHATSAPP_URL } from '../lib/social';

const OPTIONS = [
  { name: 'WhatsApp', href: WHATSAPP_URL, Icon: () => <MessageCircle size={20} aria-hidden="true" /> },
  { name: 'Facebook', href: FACEBOOK_URL, Icon: FacebookIcon },
  { name: 'Instagram', href: INSTAGRAM_URL, Icon: InstagramIcon },
];

/** Botón flotante de la web pública: despliega WhatsApp y las redes de BMQ. */
export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed right-4 sm:right-6 bottom-[calc(1rem+env(safe-area-inset-bottom))] sm:bottom-6 z-40 flex flex-col-reverse items-end gap-3 print:hidden"
    >
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="bmq-floating-contact"
        aria-label={open ? 'Cerrar opciones de contacto' : 'Abrir opciones de contacto'}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-bmq-gold text-bmq-black shadow-[0_10px_30px_rgba(0,0,0,0.5)] hover:bg-bmq-ivory transition-colors duration-300"
      >
        {open ? <X size={24} aria-hidden="true" /> : <MessageCircle size={24} aria-hidden="true" />}
      </button>

      <ul id="bmq-floating-contact" hidden={!open} className="list-none m-0 p-0 space-y-3">
        {OPTIONS.map(({ name, href, Icon }) => (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="group flex items-center justify-end gap-3"
            >
              <span className="border border-white/10 bg-bmq-charcoal px-3 py-1.5 text-xs tracking-widest uppercase text-bmq-ivory shadow-lg">
                {name}
              </span>
              <span className="flex h-12 w-12 mr-1 items-center justify-center rounded-full border border-bmq-gold/60 bg-bmq-charcoal text-bmq-gold shadow-lg group-hover:bg-bmq-gold group-hover:text-bmq-black transition-colors duration-300">
                <Icon />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
