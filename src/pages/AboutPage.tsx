import { ArrowRight } from 'lucide-react';
import { InteractiveZonesMap } from '../components/InteractiveZonesMap';
import { MediaFrame } from '../components/MediaFrame';
import { ABOUT_DATA, MEDIA_ASSETS, PageId, SITE_META } from '../data/isaData';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Page Intro / Mission */}
      <section className="border-b border-[#DCE3DF] bg-white py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                À propos · {SITE_META.brandName}
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#111815] sm:text-4xl [text-wrap:balance]">
                {ABOUT_DATA.missionTitleFr}
              </h1>
              <p className="mt-5 font-display text-xl font-medium text-[#0F4C3A]">
                {ABOUT_DATA.missionLeadFr}
              </p>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#4B5751]">
                {ABOUT_DATA.missionBodyFr.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <MediaFrame
                src={MEDIA_ASSETS.pillarAgribusiness}
                alt="Équipes et partenaires d’ISA Group échangeant autour des récoltes rurales"
                aspect="4/3"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs : Miaraka, Mahomby, Maharitra */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
            Nos valeurs
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#111815]">
            Miaraka, Mahomby, Maharitra
          </h2>
          <p className="mt-2 text-base text-[#4B5751]">
            Trois principes fondateurs qui orientent le management d’ISA Holding et l’action de terrain des six entités.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ABOUT_DATA.values.map((val, idx) => (
            <div
              key={val.name}
              className="rounded-xl border border-[#DCE3DF] bg-white p-6"
            >
              <p className="text-xs font-semibold text-[#D96B27] tabular-nums">
                0{idx + 1}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#111815]">
                {val.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#0F4C3A]">
                {val.meaningFr}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5751]">
                {val.descriptionFr}
              </p>
              <ul className="mt-4 space-y-1.5 border-t border-[#DCE3DF] pt-4 text-sm text-[#111815]">
                {val.pointsFr.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D96B27]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Historique 2017 - 2024 */}
      <section className="border-y border-[#DCE3DF] bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
              Parcours du groupe
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#111815]">
              Historique de 2017 à 2024
            </h2>
            <p className="mt-2 text-base text-[#4B5751]">
              Une construction par étapes pour relier l’amont agricole, l’accompagnement entrepreneurial, la formation et la transformation alimentaire.
            </p>
          </div>

          <ol className="mt-10 divide-y divide-[#DCE3DF] border-y border-[#DCE3DF]">
            {ABOUT_DATA.timeline.map((step) => (
              <li
                key={`${step.year}-${step.subsidiaryId}`}
                className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <div className="sm:col-span-2">
                  <span className="font-display text-2xl font-bold text-[#0F4C3A] tabular-nums">
                    {step.year}
                  </span>
                </div>
                <div className="sm:col-span-3">
                  <div className="inline-flex h-14 w-36 items-center justify-center rounded-lg border border-[#DCE3DF] bg-white p-2">
                    <img
                      src={step.logoSrc}
                      alt={`Logo ${step.entity}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                </div>
                <div className="sm:col-span-7">
                  <p className="text-xs font-semibold text-[#D96B27]">
                    {step.entity}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#111815]">
                    {step.titleFr}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B5751]">
                    {step.descriptionFr}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Zones d'intervention */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
            Territoires
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#111815]">
            {ABOUT_DATA.zonesFr.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#4B5751]">
            {ABOUT_DATA.zonesFr.lead}
          </p>
        </div>

        <InteractiveZonesMap lang="fr" />
      </section>

      {/* Équipe et gouvernance */}
      <section className="border-t border-[#DCE3DF] bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                Gouvernance
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#111815]">
                Organisation et direction du groupe
              </h2>
              <p className="mt-2 text-base text-[#4B5751]">
                Des pôles spécialisés coordonnés par ISA Holding pour accompagner chaque filiale sur le terrain.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F4C3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#092E23] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Contacter la coordination</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_DATA.team.map((member, idx) => (
              <article
                key={member.id}
                className="flex flex-col justify-between rounded-xl border border-[#DCE3DF] bg-[#F8F9F7] p-6"
              >
                <div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#EAF3EF] font-display text-sm font-bold text-[#0F4C3A] tabular-nums">
                    0{idx + 1}
                  </span>
                  <p className="mt-4 text-xs font-semibold text-[#D96B27]">
                    {member.entity}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#111815]">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#0F4C3A]">
                    {member.roleFr}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#DCE3DF] pt-4 text-xs leading-relaxed text-[#4B5751]">
                  {member.bioFr}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
