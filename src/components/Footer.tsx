import type { SVGProps } from 'react';
import { Link } from 'react-router-dom';

const iconProps: SVGProps<SVGSVGElement> = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

function FacebookIcon() {
  return (
    <svg {...iconProps}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg {...iconProps}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg {...iconProps}>
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export function Footer() {
  const socials = [
    { name: 'Facebook', href: 'https://www.facebook.com/share/1JTotVC8UK/?mibextid=wwXIfr', Icon: FacebookIcon },
    { name: 'Instagram', href: 'https://www.instagram.com/blindajemedicoquirurgico?jplx=cWFpY3p6enNyZjRw&utm_source=qr', Icon: InstagramIcon },
    { name: 'TikTok', href: 'https://www.tiktok.com/@blindajemedico?_r=1&_t=ZS-9BqS1fO83RV', Icon: TikTokIcon },
  ];

  const legal = [
    { name: 'Política de tratamiento de datos', href: '/politica-de-tratamiento-de-datos' },
    { name: 'Aviso de privacidad', href: '/aviso-de-privacidad' },
    { name: 'Autorización de tratamiento de datos', href: '/autorizacion-tratamiento-datos' },
  ];

  return (
    <footer className="bg-bmq-charcoal pt-24 pb-12 border-t border-white/10">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mb-24">

          <div className="lg:col-span-6 flex flex-col">
            <Link to="/" className="flex flex-col group w-fit mb-8">
              <img 
                src="/images/logos/BMQ_H-D-T.png" 
                alt="BMQ - Blindaje Médico Quirúrgico" 
                className="bmq-footer-logo transition-opacity duration-300 group-hover:opacity-80"
              />
            </Link>
            <p className="text-sm text-bmq-ivory/40 max-w-sm font-light leading-relaxed">
              Protección jurídica especializada y respaldo para profesionales de la salud.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-16 sm:gap-8">
            <div>
              <h4 className="text-xs tracking-widest text-bmq-ivory/30 uppercase mb-8">Legal</h4>
              <ul className="space-y-4">
                {legal.map((item) => (
                  <li key={item.name}>
                    <Link to={item.href} className="text-sm text-bmq-ivory/60 hover:text-bmq-ivory transition-colors duration-300">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs tracking-widest text-bmq-ivory/30 uppercase mb-8">Síguenos</h4>
              <ul className="flex items-center gap-4 list-none p-0 m-0">
                {socials.map(({ name, href, Icon }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`BMQ en ${name}`}
                      title={name}
                      className="flex h-11 w-11 items-center justify-center border border-white/15 text-bmq-ivory/60 hover:text-bmq-gold hover:border-bmq-gold/60 transition-colors duration-300"
                    >
                      <Icon />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-[0.65rem] text-bmq-ivory/30 tracking-wider">
          <p>&copy; {new Date().getFullYear()} BMQ - Blindaje Médico Quirúrgico. Todos los derechos reservados.</p>
          <p className="mt-4 md:mt-0">Diseño confidencial y reservado.</p>
        </div>
      </div>
    </footer>
  );
}
