import { useEffect } from 'react';

export function usePageSeo({ title, description, canonicalPath = '/', jsonLd = null }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | INSYRAA`
      : 'INSYRAA — Real Estate & Property Developers | Building Dreams. Creating Landmarks.';
    document.title = fullTitle;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    if (description) metaDesc.setAttribute('content', description);

    const origin = import.meta.env.VITE_SITE_URL || window.location.origin;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${origin}${canonicalPath}`);

    const scriptId = 'insyraa-jsonld';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) existingScript.remove();
    if (jsonLd) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, canonicalPath, jsonLd]);
}
