import { useEffect } from 'react';
import { BRAND_CONFIG } from '../config/designSystem';

interface DocumentMetaOptions {
  title: string;
  description?: string;
}

function setMetaContent(selector: string, content: string): string {
  const el = document.querySelector(selector);
  const previous = el?.getAttribute('content') || '';
  if (el) {
    el.setAttribute('content', content);
  }
  return previous;
}

export function useDocumentMeta({ title, description }: DocumentMetaOptions) {
  useEffect(() => {
    const previousTitle = document.title;
    const resolvedTitle = title.includes(BRAND_CONFIG.name)
      ? title
      : `${title} — ${BRAND_CONFIG.name}`;
    document.title = resolvedTitle;

    const prevOgTitle = setMetaContent('meta[property="og:title"]', resolvedTitle);
    const prevTwitterTitle = setMetaContent('meta[name="twitter:title"]', resolvedTitle);

    const prevDesc = description ? setMetaContent('meta[name="description"]', description) : '';
    const prevOgDesc = description
      ? setMetaContent('meta[property="og:description"]', description)
      : '';
    const prevTwitterDesc = description
      ? setMetaContent('meta[name="twitter:description"]', description)
      : '';

    return () => {
      document.title = previousTitle;
      if (prevOgTitle) setMetaContent('meta[property="og:title"]', prevOgTitle);
      if (prevTwitterTitle) setMetaContent('meta[name="twitter:title"]', prevTwitterTitle);
      if (prevDesc) setMetaContent('meta[name="description"]', prevDesc);
      if (prevOgDesc) setMetaContent('meta[property="og:description"]', prevOgDesc);
      if (prevTwitterDesc) setMetaContent('meta[name="twitter:description"]', prevTwitterDesc);
    };
  }, [title, description]);
}
