import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { MEDIA_ASSETS, NAVIGATION_ITEMS, PageId, SITE_META, SUBSIDIARIES, SubsidiaryId } from '../data/isaData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onSelectSubsidiary: (id: SubsidiaryId) => void;
}

export function Footer({ onNavigate, onSelectSubsidiary }: FooterProps) {
  return (
    <footer className="bg-[#092E23] text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3 rounded-lg bg-white px-3.5 py-2">
              <img
                src={MEDIA_ASSETS.groupLogo}
                alt="Logo ISA Group"
                loading="lazy"
                decoding="async"
                className="h-8 w-auto object-contain"
              />
              <span className="font-display text-lg font-bold tracking-tight text-[#0F4C3A]">
                {SITE_META.brandName}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-[#C9DAD3]">
              {SITE_META.ambitionFr}.
            </p>
            <p className="text-xs text-[#9BB8AC]">
              Coordination assurée par {SITE_META.coordinator} · Madagascar
            </p>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold text-white">Navigation</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-[#C9DAD3] hover:text-white transition-colors cursor-pointer"
                  >
                    {item.labelFr}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-[#C9DAD3] hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold text-white">Les entités</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SUBSIDIARIES.map((sub) => (
                <li key={sub.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectSubsidiary(sub.id);
                      onNavigate('filiales');
                    }}
                    className="text-left text-[#C9DAD3] hover:text-white transition-colors cursor-pointer"
                  >
                    {sub.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-sm font-semibold text-white">Coordonnées</h2>
            <ul className="mt-4 space-y-3 text-sm text-[#C9DAD3]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A261]" aria-hidden="true" />
                <span>{SITE_META.coordinates.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A261]" aria-hidden="true" />
                <span className="tabular-nums">
                  {SITE_META.coordinates.phones.join(' · ')}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F4A261]" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_META.coordinates.email}`}
                  className="hover:text-white underline underline-offset-2"
                >
                  {SITE_META.coordinates.email}
                </a>
              </li>
              <li className="pt-1">
                <a
                  href={SITE_META.coordinates.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#F4A261] hover:text-white transition-colors"
                >
                  <span>Facebook ISA Group</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-[#9BB8AC] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ISA Group — Antananarivo, Madagascar.</p>
          <p>Architecture modulaire prête pour intégration WordPress.</p>
        </div>
      </div>
    </footer>
  );
}
