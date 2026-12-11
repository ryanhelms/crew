import { useEffect, useRef, useState } from 'react';
import {
  DocsBrowser,
  DocsSearchModal,
  useDocsRouter,
  type DocsVirtualModule,
} from '@ryanhelms/docs';
import { CrewWorkbenchFacade, type WorkbenchState } from '../../state/crewWorkbenchFacade';
import type { PluginSiteConfig, PluginVersionMeta } from '../../types';
import { CrewWorkbench } from '../organisms/CrewWorkbench';
import { CrewSiteTemplate } from '../templates/CrewSiteTemplate';

export interface CrewSitePageProps {
  readonly config: PluginSiteConfig;
  readonly meta: PluginVersionMeta;
  readonly docs: DocsVirtualModule;
}

/** Atomic Design — Page: Connects CrewWorkbenchFacade to CrewSiteTemplate and OKF DocsBrowser. */
export function CrewSitePage({ config, meta, docs }: CrewSitePageProps) {
  const { route, isDocs, navigate } = useDocsRouter();
  const [searchOpen, setSearchOpen] = useState(false);

  const facadeRef = useRef<CrewWorkbenchFacade | null>(null);
  if (!facadeRef.current) {
    facadeRef.current = new CrewWorkbenchFacade();
  }
  const facade = facadeRef.current;
  const [workbenchState, setWorkbenchState] = useState<WorkbenchState>(() => facade.snapshot());

  useEffect(() => {
    if (isDocs) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDocs]);

  const hasDocs = docs.manifest.conceptCount > 0;

  return (
    <CrewSiteTemplate
      config={config}
      meta={meta}
      hasDocs={hasDocs}
      docsConceptCount={docs.manifest.conceptCount}
      isDocsView={isDocs}
      onNavigate={navigate}
      onSearchClick={hasDocs ? () => setSearchOpen(true) : undefined}
      docsView={
        <DocsBrowser
          manifest={docs.manifest}
          route={route}
          onNavigate={navigate}
          inlineConcepts={docs.inlineConcepts}
          initialSearchIndex={docs.searchIndex}
          searchOpen={searchOpen}
          onSearchOpenChange={setSearchOpen}
        />
      }
      workbenchSlot={
        <CrewWorkbench
          state={workbenchState}
          onSelectPreset={(presetId) => setWorkbenchState(facade.selectPreset(presetId))}
          onPromptChange={(prompt) => setWorkbenchState(facade.setPrompt(prompt))}
          onSelectRole={(role) => setWorkbenchState(facade.selectRole(role))}
        />
      }
      searchModalSlot={
        !isDocs && hasDocs ? (
          <DocsSearchModal
            open={searchOpen}
            onClose={() => setSearchOpen(false)}
            manifest={docs.manifest}
            initialSearchIndex={docs.searchIndex}
            onNavigate={navigate}
          />
        ) : null
      }
    />
  );
}
