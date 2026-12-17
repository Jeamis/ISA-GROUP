import { useState } from 'react';
import { SUBSIDIARIES, SubsidiaryId } from '../data/isaData';

interface SubsidiaryEmblemProps {
  id: SubsidiaryId;
  className?: string;
}

export function SubsidiaryEmblem({ id, className = 'h-14 w-36' }: SubsidiaryEmblemProps) {
  const [hasError, setHasError] = useState(false);
  const subsidiary = SUBSIDIARIES.find((s) => s.id === id);

  if (!subsidiary || hasError) {
    return (
      <div
        className={`flex items-center justify-center rounded-lg border border-[#DCE3DF] bg-white px-3 py-2 text-xs font-semibold text-[#0F4C3A] ${className}`}
      >
        {subsidiary?.name ?? id}
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center overflow-hidden rounded-lg border border-[#DCE3DF] bg-white px-3 py-2 ${className}`}
    >
      <img
        src={subsidiary.logoSrc}
        alt={`Logo ${subsidiary.name}`}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="max-h-full max-w-full object-contain"
      />
    </div>
  );
}
