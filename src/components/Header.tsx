import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { HomeLang, MEDIA_ASSETS, NAVIGATION_ITEMS, PageId, SITE_META } from '../data/isaData';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  activeLang: HomeLang;
  onChangeLang: (lang: HomeLang) => void;
}

export function Header({
  currentPage,
  onNavigate,
  activeLang,
  onChangeLang,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  const handleLangSelect = (lang: HomeLang) => {
    setMobileMenuOpen(false);
    onChangeLang(lang);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE3DF] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Lockup */}
        <button
          type="button"
          onClick={() => handleSelect('accueil')}
          className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-[#0F4C3A] whitespace-nowrap shrink-0 hover:text-[#092E23] transition-colors cursor-pointer"
        >
          <img
            src={MEDIA_ASSETS.groupLogo}
            alt=""
            aria-hidden="true"
            className="h-7 w-auto object-contain"
          />
          <span>{SITE_META.brandName}</span>
        </button>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-6 lg:gap-8"
        >
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#0F4C3A] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#D96B27]'
                    : 'text-[#4B5751] hover:text-[#111815]'
                }`}
              >
                {item.labelFr}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: FR/EN Switch + Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Choix de langue (accueil)"
            className="inline-flex items-center rounded-lg border border-[#DCE3DF] bg-[#F8F9F7] p-0.5"
          >
            <button
              type="button"
              onClick={() => handleLangSelect('fr')}
              aria-pressed={activeLang === 'fr'}
              className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeLang === 'fr'
                  ? 'bg-[#0F4C3A] text-white'
                  : 'text-[#4B5751] hover:text-[#111815]'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => handleLangSelect('en')}
              aria-pressed={activeLang === 'en'}
              title="Version anglaise (page d'accueil)"
              className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeLang === 'en'
                  ? 'bg-[#0F4C3A] text-white'
                  : 'text-[#4B5751] hover:text-[#111815]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleSelect('contact')}
            aria-current={currentPage === 'contact' ? 'page' : undefined}
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#0F4C3A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#092E23] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCE3DF] bg-white text-[#111815] hover:bg-[#F8F9F7] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Navigation mobile"
          className="md:hidden border-t border-[#DCE3DF] bg-white px-4 py-4"
        >
          <ul className="flex flex-col gap-1">
            {NAVIGATION_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex w-full min-h-[44px] items-center rounded-lg px-3 py-2 text-left text-base font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#EAF3EF] text-[#0F4C3A]'
                        : 'text-[#111815] hover:bg-[#F8F9F7]'
                    }`}
                  >
                    {item.labelFr}
                  </button>
                </li>
              );
            })}
            <li className="pt-2">
              <button
                type="button"
                onClick={() => handleSelect('contact')}
                className="flex w-full min-h-[44px] items-center justify-center rounded-lg bg-[#0F4C3A] px-4 py-2.5 text-base font-semibold text-white hover:bg-[#092E23] transition-colors cursor-pointer"
              >
                Contact
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
