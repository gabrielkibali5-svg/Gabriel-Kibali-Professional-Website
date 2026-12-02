import {useEffect} from 'react';

export function usePageSeo(title: string, description: string): void {
  useEffect(() => {
    document.title = title;

    const updateMeta = (selector: string, attribute: 'name' | 'property', key: string) => {
      let element = document.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', description);
    };

    const updateTitleMeta = (selector: string, attribute: 'name' | 'property', key: string) => {
      let element = document.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', title);
    };

    updateMeta('meta[name="description"]', 'name', 'description');
    updateMeta('meta[property="og:description"]', 'property', 'og:description');
    updateMeta('meta[name="twitter:description"]', 'name', 'twitter:description');
    updateTitleMeta('meta[property="og:title"]', 'property', 'og:title');
    updateTitleMeta('meta[name="twitter:title"]', 'name', 'twitter:title');
  }, [title, description]);
}
