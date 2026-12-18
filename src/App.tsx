import { useEffect, useMemo, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { CrewSection } from './components/CrewSection';
import { DeckModal } from './components/DeckModal';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { IndexSection } from './components/IndexSection';
import { MediaVault } from './components/MediaVault';
import { ProjectsRoadmap } from './components/ProjectsRoadmap';
import {
  StudioManagerDrawer,
  type ManagerTab,
} from './components/StudioManagerDrawer';
import type {
  MediaItem,
  SocialLinks,
  StudioInquiry,
  StudioState,
  StudioThemeId,
} from './types/studio';
import {
  buildDeckSlides,
  createDefaultState,
  loadStudioState,
  saveStudioState,
} from './utils/studioLogic';

export default function App() {
  const [state, setState] = useState<StudioState>(() => loadStudioState());
  const [managerOpen, setManagerOpen] = useState(false);
  const [managerTab, setManagerTab] = useState<ManagerTab>('add');
  const [deckOpen, setDeckOpen] = useState(false);
  const [notice, setNotice] = useState<string>('');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  useEffect(() => {
    const persistable: StudioState = {
      ...state,
      media: state.media.map((item) =>
        item.uploadedVideoUrl?.startsWith('blob:')
          ? { ...item, uploadedVideoUrl: undefined }
          : item,
      ),
    };
    saveStudioState(persistable);
  }, [state]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(''), 3200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  const openManager = (tab: ManagerTab = 'add') => {
    setManagerTab(tab);
    setManagerOpen(true);
  };

  const handleAddMedia = (item: MediaItem) => {
    setState((prev) => ({
      ...prev,
      media: [item, ...prev.media],
    }));
    setNotice(`Added "${item.title}" to the Studio Vault.`);
  };

  const handleDeleteMedia = (id: string) => {
    setState((prev) => ({
      ...prev,
      media: prev.media.filter((item) => item.id !== id),
    }));
    setNotice('Removed item from the Studio Vault.');
  };

  const handleUpdateLinks = (links: SocialLinks) => {
    setState((prev) => ({ ...prev, links }));
    setNotice('Official studio links updated.');
  };

  const handleChangeTheme = (theme: StudioThemeId) => {
    setState((prev) => ({ ...prev, theme }));
  };

  const handleSubmitInquiry = (inquiry: StudioInquiry) => {
    setState((prev) => ({
      ...prev,
      inquiries: [inquiry, ...prev.inquiries],
    }));
    setNotice(`Message from ${inquiry.name} saved to Inbox.`);
  };

  const handleDeleteInquiry = (id: string) => {
    setState((prev) => ({
      ...prev,
      inquiries: prev.inquiries.filter((inq) => inq.id !== id),
    }));
  };

  const handleImportState = (next: StudioState) => {
    setState(next);
    setNotice('Studio backup restored.');
  };

  const handleResetDefaults = () => {
    const defaults = createDefaultState();
    setState(defaults);
    setNotice('Studio reset to default catalog.');
  };

  const shortCount = useMemo(
    () => state.media.filter((item) => item.category === 'short-video').length,
    [state.media],
  );

  const deckSlides = useMemo(
    () => buildDeckSlides(state.media.length, state.links),
    [state.media.length, state.links],
  );

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header onOpenManager={() => openManager('add')} />

      <main>
        <HeroSection
          links={state.links}
          mediaCount={state.media.length}
          shortCount={shortCount}
          autoPlay={state.autoPlayEnabled}
          theme={state.theme}
          onToggleAutoPlay={() =>
            setState((prev) => ({ ...prev, autoPlayEnabled: !prev.autoPlayEnabled }))
          }
          onOpenDeck={() => setDeckOpen(true)}
          onOpenAddMedia={() => openManager('add')}
        />

        <IndexSection onOpenDeck={() => setDeckOpen(true)} />

        <MediaVault
          items={state.media}
          links={state.links}
          onOpenAddMedia={() => openManager('add')}
          onOpenLinks={() => openManager('links')}
          onDeleteMedia={handleDeleteMedia}
        />

        <CrewSection />

        <ProjectsRoadmap />

        <ContactSection
          links={state.links}
          onSubmitInquiry={handleSubmitInquiry}
          onOpenManager={() => openManager('links')}
        />
      </main>

      <StudioManagerDrawer
        open={managerOpen}
        initialTab={managerTab}
        state={state}
        onClose={() => setManagerOpen(false)}
        onAddMedia={handleAddMedia}
        onDeleteMedia={handleDeleteMedia}
        onUpdateLinks={handleUpdateLinks}
        onChangeTheme={handleChangeTheme}
        onDeleteInquiry={handleDeleteInquiry}
        onImportState={handleImportState}
        onResetDefaults={handleResetDefaults}
      />

      <DeckModal
        open={deckOpen}
        slides={deckSlides}
        onClose={() => setDeckOpen(false)}
      />

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border border-line bg-surface-elevated px-4 py-3 text-sm font-medium text-ink shadow-lg"
        >
          {notice}
        </div>
      )}
    </div>
  );
}
