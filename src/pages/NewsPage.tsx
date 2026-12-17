import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { MediaFrame } from '../components/MediaFrame';
import {
  ContactProfileId,
  NEWS_ARTICLES,
  NewsArticle,
  SubsidiaryId,
} from '../data/isaData';

interface NewsPageProps {
  selectedArticleId: string | null;
  onSelectArticle: (id: string | null) => void;
  onNavigateToContact: (profile: ContactProfileId, subsidiary: SubsidiaryId) => void;
}

type NewsFilter = 'all' | 'actualites' | 'recrutements';

export function NewsPage({
  selectedArticleId,
  onSelectArticle,
  onNavigateToContact,
}: NewsPageProps) {
  const [filter, setFilter] = useState<NewsFilter>('all');

  const activeArticle: NewsArticle | undefined = selectedArticleId
    ? NEWS_ARTICLES.find((a) => a.id === selectedArticleId)
    : undefined;

  if (activeArticle) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <button
          type="button"
          onClick={() => onSelectArticle(null)}
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0F4C3A] hover:text-[#D96B27] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour aux actualités et appels</span>
        </button>

        <article className="mt-6 border-t border-[#DCE3DF] pt-8">
          <p className="text-xs font-medium text-[#4B5751]">
            <span className={activeArticle.isRecruitmentOrAmi ? 'font-semibold text-[#D96B27]' : 'font-semibold text-[#0F4C3A]'}>
              {activeArticle.category}
            </span>
            <span aria-hidden="true"> · </span>
            <span>{activeArticle.entity}</span>
            <span aria-hidden="true"> · </span>
            <span>{activeArticle.dateFr}</span>
          </p>

          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-[#111815] sm:text-4xl [text-wrap:balance]">
            {activeArticle.titleFr}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-[#4B5751]">
            {activeArticle.summaryFr}
          </p>

          {activeArticle.deadlineFr && (
            <div className="mt-6 rounded-lg border border-[#F2D3BA] bg-[#FDF4EC] px-4 py-3 text-sm text-[#8C3D0E]">
              <strong>Modalités :</strong> {activeArticle.deadlineFr}
            </div>
          )}

          <div className="mt-8">
            <MediaFrame
              src={activeArticle.imageSrc}
              alt={activeArticle.imageAltFr}
              aspect="16/9"
              priority
            />
          </div>

          <div className="mt-8 space-y-5 max-w-2xl text-base leading-relaxed text-[#111815]">
            {activeArticle.bodyParagraphsFr.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE3DF] pt-8">
            <p className="text-sm text-[#4B5751]">
              {activeArticle.isRecruitmentOrAmi
                ? 'Intéressé(e) par une opportunité ou un appel à manifestation d’intérêt ?'
                : 'Souhaitez-vous échanger avec notre équipe au sujet de cette actualité ?'}
            </p>
            <button
              type="button"
              onClick={() =>
                onNavigateToContact(
                  activeArticle.recommendedProfile,
                  activeArticle.recommendedSubsidiary
                )
              }
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F4C3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#092E23] transition-colors cursor-pointer"
            >
              <span>
                {activeArticle.isRecruitmentOrAmi
                  ? 'Postuler / Répondre à l’AMI'
                  : 'Contacter ISA Group'}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    );
  }

  const filteredArticles = NEWS_ARTICLES.filter((article) => {
    if (filter === 'recrutements') return article.isRecruitmentOrAmi;
    if (filter === 'actualites') return !article.isRecruitmentOrAmi;
    return true;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-3xl border-b border-[#DCE3DF] pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
          Actualités et opportunités · ISA Group
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[#111815] sm:text-4xl [text-wrap:balance]">
          Actualités du groupe, recrutements et appels (AMI)
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5751]">
          Suivez les publications d’ISA Group, les temps forts de nos filiales et l’espace dédié aux recrutements et appels à manifestation d’intérêt.
        </p>
      </div>

      {/* Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filtrer les publications"
        className="mt-8 flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={filter === 'all'}
          onClick={() => setFilter('all')}
          className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            filter === 'all'
              ? 'bg-[#0F4C3A] text-white'
              : 'border border-[#DCE3DF] bg-white text-[#111815] hover:border-[#0F4C3A]'
          }`}
        >
          Toutes les publications ({NEWS_ARTICLES.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={filter === 'recrutements'}
          onClick={() => setFilter('recrutements')}
          className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            filter === 'recrutements'
              ? 'bg-[#0F4C3A] text-white'
              : 'border border-[#DCE3DF] bg-white text-[#111815] hover:border-[#0F4C3A]'
          }`}
        >
          Recrutements / AMI
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={filter === 'actualites'}
          onClick={() => setFilter('actualites')}
          className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            filter === 'actualites'
              ? 'bg-[#0F4C3A] text-white'
              : 'border border-[#DCE3DF] bg-white text-[#111815] hover:border-[#0F4C3A]'
          }`}
        >
          Actualités
        </button>
      </div>

      {/* Articles Grid */}
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredArticles.map((article) => (
          <article
            key={article.id}
            className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCE3DF] bg-white"
          >
            <div>
              <MediaFrame
                src={article.imageSrc}
                alt={article.imageAltFr}
                aspect="4/3"
                className="rounded-none"
              />
              <div className="p-6">
                <p className="text-xs font-medium text-[#4B5751]">
                  <span className={article.isRecruitmentOrAmi ? 'font-semibold text-[#D96B27]' : 'font-semibold text-[#0F4C3A]'}>
                    {article.category}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span>{article.dateFr}</span>
                </p>

                <h2 className="mt-2 font-display text-xl font-semibold leading-snug text-[#111815]">
                  {article.titleFr}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-[#4B5751]">
                  {article.summaryFr}
                </p>
              </div>
            </div>

            <div className="border-t border-[#DCE3DF] px-6 py-4">
              <button
                type="button"
                onClick={() => onSelectArticle(article.id)}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0F4C3A] hover:text-[#D96B27] transition-colors cursor-pointer"
              >
                <span>Lire l’article complet</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
