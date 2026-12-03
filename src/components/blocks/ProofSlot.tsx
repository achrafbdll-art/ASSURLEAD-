import { ClipboardList } from 'lucide-react';
import type { Locale } from '../../config/site';

interface ProofSlotProps {
  title: string;
  placeholderLabel: string;
  hint: string;
  locale?: Locale;
}

const PROOF_PREFIX: Record<Locale, string> = {
  fr: 'À COMPLÉTER',
  ar: 'قيد الاستكمال',
  en: 'TO BE COMPLETED',
};

export function ProofSlot({
  title,
  placeholderLabel,
  hint,
  locale = 'fr',
}: ProofSlotProps) {
  return (
    <div className="alc-proof-slot">
      <div className="alc-proof-slot-head">
        <ClipboardList size={18} aria-hidden="true" />
        <h3>{title}</h3>
      </div>
      <p className="alc-proof-slot-tag">
        [{PROOF_PREFIX[locale]} : {placeholderLabel}]
      </p>
      <p className="alc-proof-slot-hint">{hint}</p>
    </div>
  );
}
