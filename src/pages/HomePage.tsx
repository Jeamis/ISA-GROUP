import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { InteractiveZonesMap } from '../components/InteractiveZonesMap';
import { MediaFrame } from '../components/MediaFrame';
import { SubsidiaryEmblem } from '../components/SubsidiaryEmblem';
import {
  ABOUT_DATA,
  HOME_COPY,
  HomeLang,
  IMPACT_METRICS,
  MEDIA_ASSETS,
  NEWS_ARTICLES,
  PageId,
  PILLARS,
  PillarId,
  PROJECTS,
  SUBSIDIARIES,
  SubsidiaryId,
} from '../data/isaData';

interface HomePageProps {
  lang: HomeLang;
  onNavigate: (page: PageId) => void;
  onNavigateToPillar: (pillarId: PillarId) => void;
  onNavigateToSubsidiary: (subsidiaryId: SubsidiaryId) => void;
  onOpenArticle: (articleId: string) => void;
}

export function HomePage({
  lang,
  onNavigate,
  onNavigateToPillar,
  onNavigateToSubsidiary,
  onOpenArticle,
}: HomePageProps) {
  const t = HOME_COPY[lang];
  const leadProject = PROJECTS[0];
  const secondaryProjects = PROJECTS.slice(1);
  const recruitmentArticle = NEWS_ARTICLES.find((a) => a.isRecruitmentOrAmi) ?? NEWS_ARTICLES[0];
  const editorialArticles = NEWS_ARTICLES.filter((a) => a.id !== recruitmentArticle.id);

  return (
    <div>
      {/* 1. FULL-BLEED PHOTOGRAPHIC HERO */}
      <section className="relative overflow-hidden bg-[#092E23] text-white">
        <img
          src={MEDIA_ASSETS.heroAgriculture}
          alt={
            lang === 'fr'
              ? 'Rizières en terrasses des hautes terres de Madagascar au lever du soleil'
              : 'Terraced rice fields in the highlands of Madagascar at sunrise'
          }
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#092E23]/95 via-[#092E23]/80 to-[#092E23]/35"
        />

        <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-24">
          <p className="pb-6 text-xs font-medium tracking-wide text-[#E5EDE8]">
            {t.heroEyebrow}
          </p>

          <div className="max-w-3xl">
            <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-semibold leading-[1.1] tracking-tight text-white [text-wrap:balance]">
              {t.heroTitle}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#E2ECE7] sm:text-lg">
              {t.heroLead}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('projets')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#D96B27] px-6 py-3 text-sm font-semibold text-white hover:bg-[#BD591B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.heroPrimaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.heroSecondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMPACT BENCHMARKS STRIP */}
      <section className="bg-[#0F4C3A] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 className="font-display text-lg font-semibold text-white">
              {t.impactSectionTitle}
            </h2>
            <p className="text-xs text-[#C9DAD3]">{t.impactSectionNote}</p>
          </div>
          <div className="grid grid-cols-1 gap-6 border-t border-white/15 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_METRICS.map((metric) => (
              <div key={metric.id} className="space-y-1">
                <p className="font-display text-2xl font-bold text-[#F4A261] tabular-nums sm:text-3xl">
                  {metric.value}
                </p>
                <p className="text-sm font-semibold text-white">
                  {lang === 'fr' ? metric.labelFr : metric.labelEn}
                </p>
                <p className="text-xs text-[#C9DAD3]">
                  {lang === 'fr' ? metric.contextFr : metric.contextEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LES 3 PILIERS */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
            Architecture stratégique
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#111815] sm:text-4xl">
            {t.pillarsSectionTitle}
          </h2>
          <p className="mt-3 text-base text-[#4B5751]">{t.pillarsSectionLead}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCE3DF] bg-white"
            >
              <div>
                <MediaFrame
                  src={pillar.imageSrc}
                  alt={lang === 'fr' ? pillar.imageAltFr : pillar.imageAltEn}
                  aspect="4/3"
                  className="rounded-none"
                />
                <div className="p-6">
                  <p className="text-xs font-semibold text-[#D96B27] tabular-nums">
                    Pilier {pillar.index}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[#111815]">
                    {lang === 'fr' ? pillar.titleFr : pillar.titleEn}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B5751]">
                    {lang === 'fr' ? pillar.summaryFr : pillar.summaryEn}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#DCE3DF] bg-[#F8F9F7] px-6 py-4">
                <p className="text-xs font-medium text-[#4B5751]">
                  {pillar.linkedSubsidiaries.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigateToPillar(pillar.id)}
                  className="mt-2 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0F4C3A] hover:text-[#D96B27] transition-colors cursor-pointer"
                >
                  <span>{t.pillarsCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. LES 6 FILIALES */}
      <section className="border-y border-[#DCE3DF] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                Écosystème ISA Group
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#111815] sm:text-4xl">
                {t.subsidiariesSectionTitle}
              </h2>
              <p className="mt-3 text-base text-[#4B5751]">{t.subsidiariesSectionLead}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('filiales')}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0F4C3A] hover:text-[#D96B27] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.subsidiariesAllCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SUBSIDIARIES.map((sub) => (
              <article
                key={sub.id}
                className="flex flex-col justify-between rounded-xl border border-[#DCE3DF] bg-[#F8F9F7] p-6 transition-colors duration-200 hover:border-[#0F4C3A] hover:bg-white"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <SubsidiaryEmblem id={sub.id} className="h-14 w-36 shrink-0" />
                    <span className="text-right text-xs font-medium text-[#4B5751] tabular-nums">
                      {sub.foundedYear}
                    </span>
                  </div>
                  <p className="mt-3 text-xs font-medium text-[#4B5751]">
                    {sub.legalForm}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#111815]">
                    {sub.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5751]">
                    {lang === 'fr' ? sub.shortRoleFr : sub.shortRoleEn}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE3DF] pt-4">
                  <button
                    type="button"
                    onClick={() => onNavigateToSubsidiary(sub.id)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#0F4C3A] hover:text-[#D96B27] transition-colors cursor-pointer"
                  >
                    <span>{lang === 'fr' ? 'Voir la fiche' : 'View profile'}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <a
                    href={sub.referenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#4B5751] hover:text-[#0F4C3A] transition-colors"
                  >
                    <span>{lang === 'fr' ? 'Site dédié' : 'Website'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4B. HISTORIQUE AMELIORÉ (TIMELINE ALTERNÉE + LOGOS OFFICIELS) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
              2017 – 2024
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#111815] sm:text-4xl">
              {t.historySectionTitle}
            </h2>
            <p className="mt-3 text-base text-[#4B5751]">{t.historySectionLead}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('apropos')}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0F4C3A] hover:text-[#D96B27] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.historyMoreCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative mt-12">
          {/* Center vertical timeline spine on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-[#DCE3DF]"
          />

          <ol className="space-y-8 lg:space-y-12">
            {ABOUT_DATA.timeline.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <li
                  key={`${step.year}-${step.subsidiaryId}`}
                  className="relative grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-12"
                >
                  {/* Timeline center node on desktop */}
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex absolute left-1/2 top-1/2 z-10 h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#0F4C3A] bg-white font-display text-xs font-bold text-[#0F4C3A] tabular-nums"
                  >
                    {step.year.slice(2)}
                  </div>

                  {/* Text Card */}
                  <div
                    className={`rounded-xl border border-[#DCE3DF] bg-white p-6 sm:p-7 ${
                      isEven ? 'lg:col-span-6 lg:order-1' : 'lg:col-span-6 lg:order-2'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-2xl font-bold text-[#0F4C3A] tabular-nums">
                        {step.year}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                        {step.entity}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#111815]">
                      {step.titleFr}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B5751]">
                      {step.descriptionFr}
                    </p>
                  </div>

                  {/* Official Logo Side */}
                  <div
                    className={`flex items-center ${
                      isEven
                        ? 'lg:col-span-6 lg:order-2 lg:justify-start lg:pl-6'
                        : 'lg:col-span-6 lg:order-1 lg:justify-end lg:pr-6'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onNavigateToSubsidiary(step.subsidiaryId)}
                      aria-label={`Découvrir ${step.entity}`}
                      className="inline-flex h-24 w-56 items-center justify-center rounded-xl border border-[#DCE3DF] bg-white p-4 transition-colors hover:border-[#0F4C3A] cursor-pointer"
                    >
                      <img
                        src={step.logoSrc}
                        alt={`Logo ${step.entity}`}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="max-h-full max-w-full object-contain"
                      />
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 5. PROJETS PHARES (ASYMMETRIC LEAD + 2 CARDS) */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
              Action sur le terrain
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#111815] sm:text-4xl">
              {t.projectsSectionTitle}
            </h2>
            <p className="mt-3 text-base text-[#4B5751]">{t.projectsSectionLead}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projets')}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0F4C3A] hover:text-[#D96B27] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.projectsAllCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Lead Project Card */}
        <article className="mt-10 grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-[#DCE3DF] bg-white lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <MediaFrame
              src={leadProject.imageSrc}
              alt={leadProject.imageAltFr}
              aspect="4/3"
              fillDesktop
              rounded={false}
            />
          </div>
          <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold text-[#D96B27]">
                {PILLARS.find((p) => p.id === leadProject.pillarId)?.titleFr}
                <span aria-hidden="true"> · </span>
                <span className="text-[#4B5751]">{leadProject.zoneFr}</span>
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-[#111815] sm:text-3xl">
                {leadProject.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#4B5751]">
                {leadProject.summaryFr}
              </p>
              <ul className="mt-5 space-y-2 text-sm text-[#111815]">
                {leadProject.objectivesFr.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D96B27]" aria-hidden="true" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 border-t border-[#DCE3DF] pt-5">
              <button
                type="button"
                onClick={() => onNavigateToPillar(leadProject.pillarId)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F4C3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#092E23] transition-colors cursor-pointer"
              >
                <span>{lang === 'fr' ? 'Explorer ce programme' : 'Explore program'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>

        {/* Secondary Projects Grid */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {secondaryProjects.map((project) => {
            const pillar = PILLARS.find((p) => p.id === project.pillarId);
            return (
              <article
                key={project.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCE3DF] bg-white"
              >
                <div>
                  <MediaFrame
                    src={project.imageSrc}
                    alt={project.imageAltFr}
                    aspect="16/9"
                    className="rounded-none"
                  />
                  <div className="p-6">
                    <p className="text-xs font-semibold text-[#D96B27]">
                      {pillar ? (lang === 'fr' ? pillar.titleFr : pillar.titleEn) : ''}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#111815]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#4B5751]">
                      {project.summaryFr}
                    </p>
                  </div>
                </div>
                <div className="border-t border-[#DCE3DF] px-6 py-4">
                  <button
                    type="button"
                    onClick={() => onNavigateToPillar(project.pillarId)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0F4C3A] hover:text-[#D96B27] transition-colors cursor-pointer"
                  >
                    <span>{lang === 'fr' ? 'Voir la fiche projet' : 'View project'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5B. ZONES D'INTERVENTION (CARTE INTERACTIVE DE MADAGASCAR) */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
            Présence nationale
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#111815] sm:text-4xl">
            {t.zonesSectionTitle}
          </h2>
          <p className="mt-3 text-base text-[#4B5751]">{t.zonesSectionLead}</p>
        </div>

        <InteractiveZonesMap lang={lang} />
      </section>

      {/* 6. DERNIERES ACTUALITES & RECRUTEMENTS / AMI */}
      <section className="border-t border-[#DCE3DF] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                Vie du groupe
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#111815] sm:text-4xl">
                {t.newsSectionTitle}
              </h2>
              <p className="mt-3 text-base text-[#4B5751]">{t.newsSectionLead}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('actualites')}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0F4C3A] hover:text-[#D96B27] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{t.newsAllCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Highlighted Recruitment / AMI */}
            <article className="flex flex-col justify-between rounded-xl border border-[#F2D3BA] bg-[#FDF4EC] p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold text-[#BD591B]">
                  {recruitmentArticle.category} <span aria-hidden="true">·</span>{' '}
                  {recruitmentArticle.entity}
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-[#111815]">
                  {recruitmentArticle.titleFr}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5751]">
                  {recruitmentArticle.summaryFr}
                </p>
              </div>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onOpenArticle(recruitmentArticle.id)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D96B27] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#BD591B] transition-colors cursor-pointer"
                >
                  <span>{t.newsReadMore}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Editorial News List */}
            <div className="divide-y divide-[#DCE3DF] rounded-xl border border-[#DCE3DF] bg-[#F8F9F7] px-6 lg:col-span-7">
              {editorialArticles.map((article) => (
                <article
                  key={article.id}
                  className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="max-w-lg">
                    <p className="text-xs font-medium text-[#4B5751]">
                      {article.category} <span aria-hidden="true">·</span> {article.entity}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-[#111815]">
                      {article.titleFr}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#4B5751]">{article.summaryFr}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenArticle(article.id)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 self-start sm:self-center text-sm font-semibold text-[#0F4C3A] hover:text-[#D96B27] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{t.newsReadMore}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. PARTNERSHIP CALL TO ACTION */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="rounded-2xl bg-[#0F4C3A] px-6 py-12 text-white sm:px-12 sm:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                {t.partnershipTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#E2ECE7]">
                {t.partnershipLead}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#D96B27] px-6 py-3 text-sm font-semibold text-white hover:bg-[#BD591B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.partnershipPrimaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onOpenArticle(recruitmentArticle.id)}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/35 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.partnershipSecondaryCta}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
