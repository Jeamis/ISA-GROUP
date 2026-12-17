import { ArrowRight, ArrowUpRight, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { SubsidiaryEmblem } from '../components/SubsidiaryEmblem';
import { PILLARS, SUBSIDIARIES, SubsidiaryId } from '../data/isaData';

interface SubsidiariesPageProps {
  selectedSubsidiary: SubsidiaryId | 'all';
  onSelectSubsidiary: (id: SubsidiaryId | 'all') => void;
  onContactSubsidiary: (subsidiaryId: SubsidiaryId) => void;
}

export function SubsidiariesPage({
  selectedSubsidiary,
  onSelectSubsidiary,
  onContactSubsidiary,
}: SubsidiariesPageProps) {
  const visibleSubsidiaries =
    selectedSubsidiary === 'all'
      ? SUBSIDIARIES
      : SUBSIDIARIES.filter((sub) => sub.id === selectedSubsidiary);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-3xl border-b border-[#DCE3DF] pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
          Organisation · Coordination par ISA Holding
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[#111815] sm:text-4xl [text-wrap:balance]">
          Six entités complémentaires au service du monde rural malagasy
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5751]">
          Chaque filiale d’ISA Group dispose de son propre site dédié et répond à un maillon précis du développement agricole, entrepreneurial et humain. Sélectionnez une entité pour consulter son mandat, accéder à son site ou contacter son équipe.
        </p>
      </div>

      {/* Filter / Quick Selector */}
      <div
        role="tablist"
        aria-label="Filtrer par filiale ou entité"
        className="mt-8 flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedSubsidiary === 'all'}
          onClick={() => onSelectSubsidiary('all')}
          className={`min-h-[42px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedSubsidiary === 'all'
              ? 'bg-[#0F4C3A] text-white'
              : 'border border-[#DCE3DF] bg-white text-[#111815] hover:border-[#0F4C3A]'
          }`}
        >
          Toutes les entités (6)
        </button>
        {SUBSIDIARIES.map((sub) => {
          const isSelected = selectedSubsidiary === sub.id;
          return (
            <button
              key={sub.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectSubsidiary(sub.id)}
              className={`min-h-[42px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSelected
                  ? 'bg-[#0F4C3A] text-white'
                  : 'border border-[#DCE3DF] bg-white text-[#111815] hover:border-[#0F4C3A]'
              }`}
            >
              {sub.name}
            </button>
          );
        })}
      </div>

      {/* Fiches Filiales */}
      <div className="mt-10 grid grid-cols-1 gap-8">
        {visibleSubsidiaries.map((sub) => {
          const pillar = PILLARS.find((p) => p.id === sub.pillarId);
          return (
            <article
              key={sub.id}
              id={`filiale-${sub.id}`}
              className="rounded-xl border border-[#DCE3DF] bg-white p-6 sm:p-8"
            >
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
                  <SubsidiaryEmblem id={sub.id} className="h-20 w-44 shrink-0 sm:h-24 sm:w-52" />
                  <div>
                    <p className="text-xs font-medium text-[#4B5751] tabular-nums">
                      <span>Créée en {sub.foundedYear}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{sub.legalForm}</span>
                      {pillar && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span className="font-semibold text-[#D96B27]">{pillar.titleFr}</span>
                        </>
                      )}
                    </p>
                    <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#111815] sm:text-3xl">
                      {sub.name}
                    </h2>
                    <p className="mt-1 text-base font-semibold text-[#0F4C3A]">
                      {sub.shortRoleFr}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 self-start">
                  <a
                    href={sub.referenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#DCE3DF] bg-[#F8F9F7] px-4 py-2.5 text-sm font-semibold text-[#111815] hover:border-[#0F4C3A] hover:text-[#0F4C3A] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Visiter le site</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onContactSubsidiary(sub.id)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0F4C3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#092E23] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Contacter {sub.name}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#4B5751]">
                {sub.summaryFr}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-8 border-t border-[#DCE3DF] pt-6 lg:grid-cols-3">
                <div>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#4B5751]">
                    Activités principales
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#111815]">
                    {sub.activitiesFr.map((act, index) => (
                      <li key={index} className="flex items-start gap-2 leading-relaxed">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D96B27]"
                          aria-hidden="true"
                        />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 text-sm">
                  <div>
                    <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#4B5751]">
                      Publics & partenaires
                    </h3>
                    <p className="mt-1.5 text-[#111815]">{sub.targetAudienceFr}</p>
                  </div>
                  <div>
                    <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#4B5751]">
                      Périmètre géographique
                    </h3>
                    <p className="mt-1.5 text-[#4B5751]">{sub.zoneFr}</p>
                  </div>
                </div>

                <div className="rounded-lg bg-[#F8F9F7] p-4 text-xs text-[#4B5751]">
                  <p className="font-semibold text-[#111815]">
                    Contact direct — {sub.name}
                  </p>
                  <div className="mt-3 space-y-2">
                    <p className="flex items-center gap-2">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#0F4C3A]" aria-hidden="true" />
                      <span>{sub.contactEmail}</span>
                    </p>
                    <p className="flex items-center gap-2 tabular-nums">
                      <Phone className="h-3.5 w-3.5 shrink-0 text-[#0F4C3A]" aria-hidden="true" />
                      <span>{sub.contactPhone}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F4C3A]" aria-hidden="true" />
                      <span>{sub.contactAddress}</span>
                    </p>
                    <p className="flex items-center gap-2 pt-1">
                      <Globe className="h-3.5 w-3.5 shrink-0 text-[#0F4C3A]" aria-hidden="true" />
                      <a
                        href={sub.referenceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#0F4C3A] hover:underline underline-offset-2 truncate"
                      >
                        {sub.referenceUrl.replace('https://www.', '')}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
