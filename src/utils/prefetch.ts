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

export const NON_WEBGL_MODULES = new Set<EmbeddedModuleId>([
  's3-drawing',
  'guide-6',
  'guide-13',
  'elec-plans',
]);

export function isWebGlModule(id: EmbeddedModuleId): boolean {
  return !NON_WEBGL_MODULES.has(id);
}

// Global LRU cap so kept-alive tabs never exhaust browser WebGL contexts (especially on mobile).
const MAX_WEBGL_FRAMES = 4;
const activeWebGlLru: string[] = [];
const poolListeners = new Set<() => void>();

export function touchWebGlFrame(frameKey: string): boolean {
  const idx = activeWebGlLru.indexOf(frameKey);
  if (idx !== -1) {
    if (idx === activeWebGlLru.length - 1) return false;
    activeWebGlLru.splice(idx, 1);
    activeWebGlLru.push(frameKey);
    return false;
  }
  activeWebGlLru.push(frameKey);
  let evicted = false;
  while (activeWebGlLru.length > MAX_WEBGL_FRAMES) {
    activeWebGlLru.shift();
    evicted = true;
  }
  if (evicted) {
    poolListeners.forEach((cb) => cb());
  }
  return evicted;
}

export function isWebGlFrameAllowed(frameKey: string): boolean {
  return activeWebGlLru.includes(frameKey);
}

export function subscribeWebGlPool(cb: () => void): () => void {
  poolListeners.add(cb);
  return () => {
    poolListeners.delete(cb);
  };
}
