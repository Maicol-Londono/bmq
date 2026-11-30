import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';

const RESPONSABLE = 'Blindaje Médico Quirúrgico';
const CONTACT_EMAIL = 'contacto@blindajemedicoquirurgico.com';
const WHATSAPP_NUMBER = '573016546268';
const WHATSAPP_MESSAGE =
  `Hola, ${RESPONSABLE}. Autorizo el tratamiento de mis datos personales para gestionar mi solicitud, ` +
  'conforme a la Política de tratamiento de datos personales que pude consultar en blindajemedicoquirurgico.com. ' +
  'Quisiera consultar sobre…';

export const WHATSAPP_CONSENT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

interface DataConsentModalProps {
  onClose: () => void;
}

/**
 * Aviso previo al contacto por WhatsApp: informa quién trata los datos, para qué y cómo ejercer derechos.
 * "Continuar a WhatsApp" abre el chat con el mensaje de autorización prellenado.
 */
export function DataConsentModal({ onClose }: DataConsentModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const continueRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    continueRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 print:hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.3 }}
        className="absolute inset-0 bg-bmq-black/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="data-consent-title"
        aria-describedby="data-consent-body"
        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: 'easeOut' }}
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-bmq-charcoal border border-white/10 border-t-2 border-t-bmq-gold shadow-[0_30px_80px_rgba(0,0,0,0.6)] p-8 sm:p-10"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-4 right-4 p-2 text-bmq-ivory/50 hover:text-bmq-ivory transition-colors"
        >
          <X size={20} />
        </button>

        <p className="text-[0.7rem] tracking-[0.25em] uppercase text-bmq-gold mb-4">Tratamiento de datos personales</p>
        <h2 id="data-consent-title" className="font-serif text-2xl sm:text-3xl leading-snug text-bmq-ivory mb-6">
          Antes de escribirnos por WhatsApp
        </h2>

        <div id="data-consent-body" className="space-y-4 text-[15px] sm:text-[16px] leading-relaxed text-bmq-ivory/80 font-light">
          <p>
            {RESPONSABLE} tratará tus datos de contacto y la información general que compartas para responder tu
            solicitud, coordinar una consulta y darle seguimiento.
          </p>
          <p>
            Puedes ejercer tus derechos sobre tus datos escribiendo a{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-bmq-ivory underline underline-offset-4 decoration-bmq-gold/60 hover:decoration-bmq-gold break-all">
              {CONTACT_EMAIL}
            </a>
            . Consulta la{' '}
            <button
              type="button"
              onClick={onClose}
              className="text-bmq-ivory underline underline-offset-4 decoration-bmq-gold/60 hover:decoration-bmq-gold"
            >
              Política de tratamiento de datos personales
            </button>
            .
          </p>
          <p>
            El suministro de datos sensibles es facultativo. Evita enviar historias clínicas o documentos de terceros
            en el primer mensaje.
          </p>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <a
            ref={continueRef}
            href={WHATSAPP_CONSENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex items-center justify-center bg-bmq-gold text-bmq-black px-8 py-4 text-xs tracking-[0.2em] font-medium transition-all duration-500 hover:bg-white"
          >
            <MessageCircle size={16} className="mr-3" />
            CONTINUAR A WHATSAPP
          </a>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center border border-white/20 px-8 py-4 text-xs tracking-[0.2em] font-medium text-bmq-ivory hover:bg-bmq-ivory hover:text-bmq-black transition-all duration-300"
          >
            LEER LA POLÍTICA
          </button>
        </div>
      </motion.div>
    </div>
  );
}
