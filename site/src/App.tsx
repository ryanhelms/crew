import docsBundle from 'virtual:plugin-docs';
import type { DocsVirtualModule } from '@ryanhelms/docs';
import rawConfig from '../plugin.site.json';
import { CrewSitePage } from './components/pages/CrewSitePage';
import type { PluginSiteConfig, PluginVersionMeta } from './types';

const siteConfig = rawConfig as PluginSiteConfig;

const FALLBACK_META: PluginVersionMeta = {
  name: siteConfig.name,
  version: siteConfig.version,
  tag: `v${siteConfig.version}`,
  commit: 'dev',
  builtAt: '2026-12-11T00:00:00Z',
  marketplace: siteConfig.marketplace,
  source: 'plugin.site.json',
};

export interface AppProps {
  config?: PluginSiteConfig;
  meta?: PluginVersionMeta;
  docs?: DocsVirtualModule;
}

export function App({ config = siteConfig, meta, docs = docsBundle }: AppProps = {}) {
  const versionMeta: PluginVersionMeta =
    meta ?? (typeof __PLUGIN_META__ !== 'undefined' ? __PLUGIN_META__ : FALLBACK_META);

  return <CrewSitePage config={config} meta={versionMeta} docs={docs} />;
}
