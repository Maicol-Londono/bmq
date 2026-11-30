import { useCallback, useState } from 'react';
import { LegalDocument } from '../components/LegalDocument';
import { DataConsentModal } from '../components/DataConsentModal';
import { POLITICA_TRATAMIENTO_DATOS } from '../content/politicaTratamientoDatos';

export function PoliticaTratamientoDatos() {
  const [showConsent, setShowConsent] = useState(true);
  const closeConsent = useCallback(() => setShowConsent(false), []);

  return (
    <>
      <LegalDocument doc={POLITICA_TRATAMIENTO_DATOS} />
      {showConsent && <DataConsentModal onClose={closeConsent} />}
    </>
  );
}
