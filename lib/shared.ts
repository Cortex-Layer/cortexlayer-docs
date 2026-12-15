import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Cortex Layer';
export const siteUrl = 'https://docs.cortexlayer.net';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';
export const docsContentRoute = '/llms.mdx/docs';

export const gitConfig = {
  user: 'Cortex-Layer',
  repo: 'cortexlayer-python',
  branch: 'main',
  // The header links to the open-source library above; each page's "Open in GitHub" links to
  // its source file, which lives in the docs repo.
  docsRepo: 'cortexlayer-docs',
};

const getContentUrl = createGetUrl(docsContentRoute);

export function getPageMarkdownUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'content.md'];

  return { segments, url: getContentUrl(segments, page.locale) };
}

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
