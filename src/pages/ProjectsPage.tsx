import { ArrowRight } from 'lucide-react';
import { MediaFrame } from '../components/MediaFrame';
import { PILLARS, PillarId, PROJECTS } from '../data/isaData';

interface ProjectsPageProps {
  selectedPillar: PillarId | 'all';
  onSelectPillar: (pillarId: PillarId | 'all') => void;
  onInquireProject: () => void;
}

export function ProjectsPage({
  selectedPillar,
  onSelectPillar,
  onInquireProject,
}: ProjectsPageProps) {
  const filteredProjects =
    selectedPillar === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.pillarId === selectedPillar);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-3xl border-b border-[#DCE3DF] pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
          Projets et programmes · ISA Group
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[#111815] sm:text-4xl [text-wrap:balance]">
          Initiatives structurantes dans les territoires
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4B5751]">
          Filtrez nos programmes phares selon les trois piliers stratégiques d’ISA Group : production agricole et alimentaire, agribusiness durable et capital humain.
        </p>
      </div>

      {/* Pillar Filter Controls */}
      <div
        role="tablist"
        aria-label="Filtrer les projets par pilier stratégique"
        className="mt-8 flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedPillar === 'all'}
          onClick={() => onSelectPillar('all')}
          className={`min-h-[44px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            selectedPillar === 'all'
              ? 'bg-[#0F4C3A] text-white'
              : 'border border-[#DCE3DF] bg-white text-[#111815] hover:border-[#0F4C3A]'
          }`}
        >
          Tous les piliers ({PROJECTS.length})
        </button>

        {PILLARS.map((pillar) => {
          const isActive = selectedPillar === pillar.id;
          return (
            <button
              key={pillar.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectPillar(pillar.id)}
              className={`min-h-[44px] rounded-lg px-4 py-2 text-left text-sm font-semibold transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#0F4C3A] text-white'
                  : 'border border-[#DCE3DF] bg-white text-[#111815] hover:border-[#0F4C3A]'
              }`}
            >
              {pillar.titleFr}
            </button>
          );
        })}
      </div>

      {/* Project List */}
      <div className="mt-10 space-y-10">
        {filteredProjects.map((project) => {
          const pillar = PILLARS.find((p) => p.id === project.pillarId);
          return (
            <article
              key={project.id}
              className="overflow-hidden rounded-xl border border-[#DCE3DF] bg-white"
            >
              <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-5">
                  <MediaFrame
                    src={project.imageSrc}
                    alt={project.imageAltFr}
                    aspect="4/3"
                    fillDesktop
                    rounded={false}
                  />
                </div>

                <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <p className="text-xs font-semibold text-[#D96B27]">
                      {pillar?.titleFr}
                      <span aria-hidden="true"> · </span>
                      <span className="text-[#4B5751]">{project.statusFr}</span>
                    </p>

                    <h2 className="mt-2 font-display text-2xl font-semibold text-[#111815] sm:text-3xl">
                      {project.title}
                    </h2>

                    <p className="mt-3 text-base leading-relaxed text-[#4B5751]">
                      {project.summaryFr}
                    </p>

                    <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-[#DCE3DF] pt-5 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#4B5751]">
                          Entités mobilisées
                        </dt>
                        <dd className="mt-1 font-medium text-[#111815]">{project.leadEntity}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#4B5751]">
                          Zones d’intervention
                        </dt>
                        <dd className="mt-1 font-medium text-[#111815]">{project.zoneFr}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#4B5751]">
                          Partenaires
                        </dt>
                        <dd className="mt-1 text-[#4B5751]">{project.partnersFr}</dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-wider text-[#4B5751]">
                          Suivi & indicateurs
                        </dt>
                        <dd className="mt-1 text-[#4B5751]">{project.resultsFr}</dd>
                      </div>
                    </dl>

                    <div className="mt-6 border-t border-[#DCE3DF] pt-5">
                      <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#4B5751]">
                        Axes d’action du projet
                      </h3>
                      <ul className="mt-2.5 space-y-1.5 text-sm text-[#111815]">
                        {project.objectivesFr.map((obj, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D96B27]"
                              aria-hidden="true"
                            />
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-[#DCE3DF] pt-5">
                    <button
                      type="button"
                      onClick={onInquireProject}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F4C3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#092E23] transition-colors cursor-pointer"
                    >
                      <span>Échanger sur ce projet</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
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
