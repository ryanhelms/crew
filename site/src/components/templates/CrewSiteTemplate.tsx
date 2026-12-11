import type { ReactNode } from 'react';
import { PluginSiteTemplate, SectionBand } from '@ryanhelms/ui';
import type { PluginSiteConfig, PluginVersionMeta } from '../../types';

export interface CrewSiteTemplateProps {
  readonly config: PluginSiteConfig;
  readonly meta: PluginVersionMeta;
  readonly hasDocs: boolean;
  readonly docsConceptCount: number;
  readonly isDocsView: boolean;
  readonly onNavigate: (href: string) => void;
  readonly onSearchClick?: (() => void) | undefined;
  readonly docsView: ReactNode;
  readonly workbenchSlot: ReactNode;
  readonly searchModalSlot?: ReactNode;
}

/** Atomic Design — Template: Composes @ryanhelms/ui PluginSiteTemplate with the live Crew Workbench. */
export function CrewSiteTemplate({
  config,
  meta,
  hasDocs,
  docsConceptCount,
  isDocsView,
  onNavigate,
  onSearchClick,
  docsView,
  workbenchSlot,
  searchModalSlot,
}: CrewSiteTemplateProps) {
  return (
    <>
      <PluginSiteTemplate
        config={config}
        meta={meta}
        hasDocs={hasDocs}
        docsConceptCount={docsConceptCount}
        isDocsView={isDocsView}
        onNavigate={onNavigate}
        onSearchClick={onSearchClick}
        docsView={docsView}
      />
      {!isDocsView && (
        <SectionBand
          id="workbench"
          heading="Interactive Context Role Router & Hook Simulator"
          subhead="Running Crew's browser-native strict TypeScript core directly in your browser — inspect dynamic GoF/EIP routing slips, rulebook-hub policy merges, and live Claude/Antigravity prompt hook payloads."
        >
          {workbenchSlot}
        </SectionBand>
      )}
      {searchModalSlot}
    </>
  );
}
