import { MapPin } from 'lucide-react';
import { useState } from 'react';
import {
  HomeLang,
  InterventionZone,
  MADAGASCAR_ZONES,
  MEDIA_ASSETS,
  ZoneCategoryId,
} from '../data/isaData';

interface InteractiveZonesMapProps {
  lang?: HomeLang;
}

type ZoneFilter = 'all' | ZoneCategoryId;

const CATEGORY_COLORS: Record<ZoneCategoryId, { dot: string; activeRing: string }> = {
  siege: { dot: 'bg-[#DC2626]', activeRing: 'ring-white' },
  permanente: { dot: 'bg-[#0F7A3A]', activeRing: 'ring-white' },
  frequente: { dot: 'bg-[#4AA946]', activeRing: 'ring-white' },
  ponctuelle: { dot: 'bg-[#94C83D]', activeRing: 'ring-[#092E23]' },
};

export function InteractiveZonesMap({ lang = 'fr' }: InteractiveZonesMapProps) {
  const [filter, setFilter] = useState<ZoneFilter>('all');
  const [selectedZoneId, setSelectedZoneId] = useState<string>('siege-social');

  const visibleZones =
    filter === 'all'
      ? MADAGASCAR_ZONES
      : MADAGASCAR_ZONES.filter((z) => z.category === filter);

  const selectedZone: InterventionZone =
    visibleZones.find((z) => z.id === selectedZoneId) ??
    visibleZones[0] ??
    MADAGASCAR_ZONES[0];

  const handleFilterChange = (nextFilter: ZoneFilter) => {
    setFilter(nextFilter);
    const matching =
      nextFilter === 'all'
        ? MADAGASCAR_ZONES
        : MADAGASCAR_ZONES.filter((z) => z.category === nextFilter);
    if (matching.length > 0 && !matching.some((z) => z.id === selectedZoneId)) {
      setSelectedZoneId(matching[0].id);
    }
  };

  const filterButtons: { id: ZoneFilter; labelFr: string; labelEn: string; dotColor?: string }[] = [
    { id: 'all', labelFr: 'Toutes les zones', labelEn: 'All regions' },
    {
      id: 'siege',
      labelFr: 'Siège social',
      labelEn: 'Headquarters',
      dotColor: 'bg-[#DC2626]',
    },
    {
      id: 'permanente',
      labelFr: 'Présence permanente',
      labelEn: 'Permanent presence',
      dotColor: 'bg-[#0F7A3A]',
    },
    {
      id: 'frequente',
      labelFr: 'Interventions fréquentes',
      labelEn: 'Frequent operations',
      dotColor: 'bg-[#4AA946]',
    },
    {
      id: 'ponctuelle',
      labelFr: 'Interventions ponctuelles',
      labelEn: 'Occasional operations',
      dotColor: 'bg-[#94C83D]',
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#DCE3DF] bg-[#092E23] text-white">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Interactive Madagascar Map */}
        <div className="relative flex items-center justify-center bg-[#0B372A] p-6 sm:p-10 lg:col-span-5">
          <div className="relative mx-auto w-full max-w-[270px] sm:max-w-[300px]">
            <img
              src={MEDIA_ASSETS.madagascarMap}
              alt={
                lang === 'fr'
                  ? 'Carte interactive des régions de Madagascar'
                  : 'Interactive map of Madagascar regions'
              }
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="block h-auto w-full select-none drop-shadow-md"
            />

            {/* Interactive region markers */}
            {visibleZones.map((zone) => {
              const isSelected = selectedZone.id === zone.id;
              const style = CATEGORY_COLORS[zone.category];

              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelectedZoneId(zone.id)}
                  aria-label={`${zone.name} — ${
                    lang === 'fr' ? zone.categoryLabelFr : zone.categoryLabelEn
                  }`}
                  aria-pressed={isSelected}
                  style={{ left: `${zone.x}%`, top: `${zone.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-white ${
                    isSelected ? 'z-20 scale-125' : 'z-10 hover:scale-110'
                  }`}
                >
                  {zone.category === 'siege' ? (
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full bg-[#DC2626] text-white shadow-md ring-2 ${
                        isSelected ? 'ring-white scale-110' : 'ring-white/80'
                      }`}
                    >
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                  ) : (
                    <span
                      className={`block h-4 w-4 rounded-full border-2 border-white shadow-sm ${
                        style.dot
                      } ${isSelected ? 'ring-4 ring-white/50' : ''}`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Interactive Legend Filters + Region Selector + Live Detail */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
          <div>
            {/* Filter Controls */}
            <div
              role="tablist"
              aria-label={
                lang === 'fr'
                  ? 'Filtrer par niveau de présence territoriale'
                  : 'Filter by territorial presence'
              }
              className="flex flex-wrap gap-2"
            >
              {filterButtons.map((btn) => {
                const isActive = filter === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(btn.id)}
                    className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#092E23]'
                        : 'border border-white/20 bg-white/5 text-[#E2ECE7] hover:bg-white/15'
                    }`}
                  >
                    {btn.dotColor && (
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${btn.dotColor} border border-white/70`}
                        aria-hidden="true"
                      />
                    )}
                    <span>{lang === 'fr' ? btn.labelFr : btn.labelEn}</span>
                  </button>
                );
              })}
            </div>

            {/* Selected Region Detail Card */}
            <div
              aria-live="polite"
              className="mt-6 rounded-xl border border-white/20 bg-white/10 p-5"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`h-3 w-3 rounded-full border border-white ${
                    CATEGORY_COLORS[selectedZone.category].dot
                  }`}
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#F4A261]">
                  {lang === 'fr'
                    ? selectedZone.categoryLabelFr
                    : selectedZone.categoryLabelEn}
                </span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                {selectedZone.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E2ECE7]">
                {lang === 'fr' ? selectedZone.detailFr : selectedZone.detailEn}
              </p>
            </div>

            {/* Region Selection List */}
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9BB8AC]">
                {lang === 'fr'
                  ? 'Sélectionner une région ou un pôle'
                  : 'Select a region or hub'}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {visibleZones.map((zone) => {
                  const isSelected = selectedZone.id === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setSelectedZoneId(zone.id)}
                      className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#D96B27] text-white'
                          : 'bg-white/10 text-[#E2ECE7] hover:bg-white/20'
                      }`}
                    >
                      {zone.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <p className="mt-6 border-t border-white/15 pt-4 text-xs text-[#C9DAD3]">
            {lang === 'fr'
              ? 'Présence permanente : Itasy, Bongolava, Analamanga · Interventions fréquentes : Anosy, Androy, Atsimo Andrefana, DIANA, Vatovavy, Fitovinany, Atsimo Atsinanana, Menabe, Melaky.'
              : 'Permanent presence: Itasy, Bongolava, Analamanga · Frequent operations: Anosy, Androy, Atsimo Andrefana, DIANA, Vatovavy, Fitovinany, Atsimo Atsinanana, Menabe, Melaky.'}
          </p>
        </div>
      </div>
    </div>
  );
}
