/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  ContactProfileId,
  HomeLang,
  PageId,
  PillarId,
  SubsidiaryId,
} from './data/isaData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NewsPage } from './pages/NewsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SubsidiariesPage } from './pages/SubsidiariesPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('accueil');
  const [homeLang, setHomeLang] = useState<HomeLang>('fr');
  const [selectedSubsidiary, setSelectedSubsidiary] = useState<SubsidiaryId | 'all'>('all');
  const [selectedPillar, setSelectedPillar] = useState<PillarId | 'all'>('all');
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [contactPreset, setContactPreset] = useState<{
    profile: ContactProfileId;
    subsidiary: SubsidiaryId;
    nonce: number;
  }>({
    profile: 'bailleur',
    subsidiary: 'holding',
    nonce: 0,
  });

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    if (page !== 'actualites') {
      setSelectedArticleId(null);
    }
    scrollTop();
  };

  const handleNavigateToPillar = (pillarId: PillarId) => {
    setSelectedPillar(pillarId);
    setCurrentPage('projets');
    scrollTop();
  };

  const handleNavigateToSubsidiary = (subsidiaryId: SubsidiaryId) => {
    setSelectedSubsidiary(subsidiaryId);
    setCurrentPage('filiales');
    scrollTop();
  };

  const handleOpenArticle = (articleId: string) => {
    setSelectedArticleId(articleId);
    setCurrentPage('actualites');
    scrollTop();
  };

  const handleNavigateToContact = (
    profile: ContactProfileId = 'bailleur',
    subsidiary: SubsidiaryId = 'holding'
  ) => {
    setContactPreset((prev) => ({
      profile,
      subsidiary,
      nonce: prev.nonce + 1,
    }));
    setCurrentPage('contact');
    scrollTop();
  };

  const handleHeaderLangChange = (lang: HomeLang) => {
    setHomeLang(lang);
    if (lang === 'en' && currentPage !== 'accueil') {
      setCurrentPage('accueil');
      scrollTop();
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F9F7] text-[#111815]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0F4C3A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Aller au contenu principal
      </a>

      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        activeLang={currentPage === 'accueil' ? homeLang : 'fr'}
        onChangeLang={handleHeaderLangChange}
      />

      <main id="main-content" className="flex-1">
        {currentPage === 'accueil' && (
          <HomePage
            lang={homeLang}
            onNavigate={navigateTo}
            onNavigateToPillar={handleNavigateToPillar}
            onNavigateToSubsidiary={handleNavigateToSubsidiary}
            onOpenArticle={handleOpenArticle}
          />
        )}

        {currentPage === 'apropos' && <AboutPage onNavigate={navigateTo} />}

        {currentPage === 'filiales' && (
          <SubsidiariesPage
            selectedSubsidiary={selectedSubsidiary}
            onSelectSubsidiary={setSelectedSubsidiary}
            onContactSubsidiary={(subId) => handleNavigateToContact('producteur', subId)}
          />
        )}

        {currentPage === 'projets' && (
          <ProjectsPage
            selectedPillar={selectedPillar}
            onSelectPillar={setSelectedPillar}
            onInquireProject={() => handleNavigateToContact('bailleur', 'holding')}
          />
        )}

        {currentPage === 'actualites' && (
          <NewsPage
            selectedArticleId={selectedArticleId}
            onSelectArticle={(id) => {
              setSelectedArticleId(id);
              scrollTop();
            }}
            onNavigateToContact={handleNavigateToContact}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            key={contactPreset.nonce}
            initialProfile={contactPreset.profile}
            initialSubsidiary={contactPreset.subsidiary}
          />
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        onSelectSubsidiary={(subId) => setSelectedSubsidiary(subId)}
      />
    </div>
  );
}
