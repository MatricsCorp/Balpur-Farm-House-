import { EmbeddedModuleId, MODULES, PovId } from '../data/projectData';

const prefetchedUrls = new Set<string>();

export function prefetchResource(href: string, as: 'script' | 'document' = 'document') {
  if (typeof document === 'undefined' || !href || prefetchedUrls.has(href)) return;
  prefetchedUrls.add(href);
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.as = as;
  link.href = href;
  document.head.appendChild(link);
}

export function prefetchThreeVendor() {
  prefetchResource('/assets/vendor/three.min.js', 'script');
}

export function prefetchModule(moduleId: EmbeddedModuleId) {
  const mod = MODULES[moduleId];
  if (!mod) return;
  prefetchThreeVendor();
  prefetchResource(mod.filePath, 'document');
}

const POV_PRIMARY_MODULE: Partial<Record<PovId, EmbeddedModuleId>> = {
  construction: 'rebar-xray',
  wiring: 'wiring-walk',
  interior: 'inside-3d',
  garden: 'garden-3d',
  water: 'water-walk',
};

export function prefetchPov(pov: PovId) {
  const modId = POV_PRIMARY_MODULE[pov];
  if (modId) prefetchModule(modId);
}
