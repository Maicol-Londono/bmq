import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { getJson } from '../../lib/api';

/** GET /affiliation/payment-term: HUB resuelve cuál condición aplica; aquí solo se muestra. */
interface PaymentTerm {
  term_type: string;
  term_label: string;
  frequency: string | null;
  frequency_label: string | null;
  starts_at: string | null;
  ends_at: string | null;
  status: 'current' | 'expired' | 'scheduled';
}

const STATUS_LABELS: Record<PaymentTerm['status'], string> = {
  current: 'Vigente',
  expired: 'No vigente (vencida)',
  scheduled: 'No vigente (aún no inicia)',
};

const formatDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' }) : null;

export function Perfil() {
  const { user, activeAffiliation } = useAuth();
  const affiliationId = activeAffiliation?.id;
  const [term, setTerm] = useState<PaymentTerm | null>(null);
  const [termState, setTermState] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    // Cada afiliación activa tiene su propia forma de pago: se vuelve a consultar al cambiar.
    if (!affiliationId) return;
    let cancelled = false;
    setTermState('loading');
    setTerm(null);
    getJson<{ data: PaymentTerm | null }>('/affiliation/payment-term')
      .then((res) => {
        if (cancelled) return;
        setTerm(res.data);
        setTermState('ready');
      })
      .catch((err) => {
        console.error(err);
        if (!cancelled) setTermState('error');
      });
    return () => {
      cancelled = true;
    };
  }, [affiliationId]);

  return (
    <div className="@container p-5 sm:p-8 lg:p-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 lg:mb-12">
        <h1 className="font-serif text-3xl lg:text-4xl text-bmq-ivory mb-2">Mi Perfil</h1>
        <p className="text-sm font-light text-bmq-ivory/60">Información profesional sincronizada con Wellezy Hub.</p>
      </motion.div>

      <div className="grid grid-cols-1 @4xl:grid-cols-2 gap-6 max-w-7xl">
        <section className="@container min-w-0 bg-bmq-charcoal border border-white/5 p-6 sm:p-8">
          <div className="space-y-8 break-words">
            <div>
              <span className="text-[0.65rem] tracking-[0.2em] uppercase text-bmq-ivory/40 block mb-1">Nombre Completo</span>
              <p className="text-lg text-bmq-ivory">{user?.fullName}</p>
            </div>
            <div className="grid grid-cols-1 @xs:grid-cols-2 gap-6 @xs:gap-8">
              <div>
                <span className="text-[0.65rem] tracking-[0.2em] uppercase text-bmq-ivory/40 block mb-1">Documento</span>
                <p className="text-bmq-ivory">{user?.documentType.toUpperCase()} {user?.documentNumber}</p>
              </div>
              <div>
                <span className="text-[0.65rem] tracking-[0.2em] uppercase text-bmq-ivory/40 block mb-1">Correo Electrónico</span>
                <p className="text-bmq-ivory">{user?.email}</p>
              </div>
            </div>
            <div className="grid grid-cols-1 @xs:grid-cols-2 gap-6 @xs:gap-8">
              <div>
                <span className="text-[0.65rem] tracking-[0.2em] uppercase text-bmq-ivory/40 block mb-1">Especialidad</span>
                <p className="text-bmq-ivory">{user?.specialty}</p>
              </div>
              <div>
                <span className="text-[0.65rem] tracking-[0.2em] uppercase text-bmq-ivory/40 block mb-1">Institución / Clínica</span>
                <p className="text-bmq-ivory">{user?.institution}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="@container min-w-0 bg-bmq-charcoal border border-white/5 p-6 sm:p-8">
          <span className="text-[0.65rem] tracking-[0.2em] uppercase text-bmq-ivory/40 block mb-3">Forma de pago</span>
          {termState === 'loading' && <p className="text-sm text-bmq-ivory/50 font-light">Consultando...</p>}
          {termState === 'error' && (
            <p className="text-sm text-red-400 font-light">No fue posible consultar la forma de pago. Intenta de nuevo más tarde.</p>
          )}
          {termState === 'ready' && !term && <p className="text-bmq-ivory/70">Sin forma de pago configurada</p>}
          {termState === 'ready' && term && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 @xs:grid-cols-2 gap-6 @xs:gap-8">
                <div>
                  <span className="text-[0.65rem] tracking-[0.2em] uppercase text-bmq-ivory/40 block mb-1">Modalidad</span>
                  <p className="text-bmq-ivory">{term.term_label}</p>
                </div>
                <div>
                  <span className="text-[0.65rem] tracking-[0.2em] uppercase text-bmq-ivory/40 block mb-1">Estado</span>
                  <p className={term.status === 'current' ? 'text-bmq-gold' : 'text-amber-400'}>{STATUS_LABELS[term.status]}</p>
                </div>
              </div>
              {term.frequency_label && (
                <div>
                  <span className="text-[0.65rem] tracking-[0.2em] uppercase text-bmq-ivory/40 block mb-1">Frecuencia de corte</span>
                  <p className="text-bmq-ivory">{term.frequency_label}</p>
                </div>
              )}
              <div className="grid grid-cols-1 @xs:grid-cols-2 gap-6 @xs:gap-8">
                <div>
                  <span className="text-[0.65rem] tracking-[0.2em] uppercase text-bmq-ivory/40 block mb-1">Desde</span>
                  <p className="text-bmq-ivory">{formatDate(term.starts_at) ?? '—'}</p>
                </div>
                <div>
                  <span className="text-[0.65rem] tracking-[0.2em] uppercase text-bmq-ivory/40 block mb-1">Hasta</span>
                  <p className="text-bmq-ivory">{formatDate(term.ends_at) ?? 'Sin fecha de cierre'}</p>
                </div>
              </div>
              {term.status !== 'current' && (
                <p className="text-xs text-amber-400/90 font-light">
                  Esta afiliación no tiene una condición de pago vigente; se muestra la última registrada.
                </p>
              )}
            </div>
          )}
        </section>
      </div>

      <p className="mt-6 text-xs text-bmq-ivory/30 italic">Para modificar estos datos, debes contactar a tu asesor comercial o gestionarlo desde la aplicación central.</p>
    </div>
  );
}
