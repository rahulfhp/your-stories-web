import mixpanel from '@/config/mixpanelConfig';

const isBrowser = typeof window !== 'undefined';

export type StorePlatform = 'android' | 'ios';

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');

const shortHash = (value: string) => {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash = Math.imul(hash ^ value.charCodeAt(index), 16777619);
  }
  return (hash >>> 0).toString(36).padStart(6, '0').slice(-6);
};

export const getStoreUrl = (platform: StorePlatform, pagePath: string, ctaLocation?: string) => {
  const page = pagePath.replace(/^\/+|\/+$/g, '').replace(/[^a-z0-9_-]/gi, '_') || 'home';
  if (platform === 'android') {
    const referrer = encodeURIComponent(`utm_source=website&utm_medium=organic&utm_campaign=${page}${ctaLocation ? `&utm_content=${ctaLocation}` : ''}`);
    return `https://play.google.com/store/apps/details?id=com.mindefy.phoneaddiction.mobilepe&referrer=${referrer}`;
  }
  const url = new URL('https://apps.apple.com/in/app/yourhour/id6784166547');
  const providerToken = process.env.NEXT_PUBLIC_APP_STORE_PROVIDER_TOKEN;
  if (providerToken) {
    url.searchParams.set('pt', providerToken);
    const campaign = `web_seo_${page}${ctaLocation ? `_${ctaLocation}` : ''}`;
    const shortCampaign = ctaLocation
      ? `web_seo_${page.slice(0, 8)}_${ctaLocation.slice(0, 6)}_${shortHash(campaign)}`
      : `web_seo_${page.slice(0, 15)}_${shortHash(campaign)}`;
    url.searchParams.set('ct', campaign.length <= 30 ? campaign : shortCampaign);
    url.searchParams.set('mt', '8');
  }
  return url.toString();
};

const ctaLabel = (element: HTMLElement) =>
  element.getAttribute('data-cta-label') ||
  element.getAttribute('aria-label') ||
  element.textContent?.trim().replace(/\s+/g, ' ') ||
  element.querySelector('img[alt]')?.getAttribute('alt') ||
  element.getAttribute('title') ||
  element.tagName.toLowerCase();

const ctaDestination = (element: HTMLElement) => {
  if (!(element instanceof HTMLAnchorElement)) return '';
  const url = new URL(element.href);
  return url.origin === window.location.origin ? url.pathname : url.hostname || url.protocol.slice(0, -1);
};

export const trackWebsiteCtaClick = (target: EventTarget | null) => {
  if (!isBrowser || !(target instanceof Element)) return;
  const element = target.closest<HTMLElement>('a, button, [role="button"], [data-cta-id]');
  if (!element || element.hasAttribute('disabled') || element.hasAttribute('data-no-cta-tracking')) return;

  const label = ctaLabel(element);
  const regionElement = element.closest<HTMLElement>('section[id], header, footer, main[id], article[id]');
  const region = regionElement?.id || regionElement?.tagName.toLowerCase() || 'content';
  const destination = ctaDestination(element);
  const peers = Array.from(document.querySelectorAll<HTMLElement>('a, button, [role="button"], [data-cta-id]'))
    .filter((candidate) => {
      const candidateRegion = candidate.closest<HTMLElement>('section[id], header, footer, main[id], article[id]');
      return (candidateRegion?.id || candidateRegion?.tagName.toLowerCase() || 'content') === region &&
        ctaLabel(candidate) === label &&
        ctaDestination(candidate) === destination;
    });
  const occurrence = peers.indexOf(element) + 1;
  const page = slug(window.location.pathname) || 'home';
  const identity = `${window.location.pathname}|${region}|${label}|${destination}|${occurrence}`;
  const ctaId = element.dataset.ctaId
    ? `${page.slice(0, 24)}_${slug(element.dataset.ctaId).slice(0, 70)}`
    : `${page.slice(0, 24)}_${slug(region).slice(0, 16)}_${slug(label).slice(0, 28)}_${shortHash(identity)}`;
  const parameters = {
    cta_id: ctaId,
    cta_label: label.slice(0, 100),
    cta_location: region,
    cta_destination: destination.slice(0, 100),
    page_path: window.location.pathname,
  };
  (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.('event', 'cta_click', parameters);
};

export const trackStoreClick = (platform: StorePlatform, ctaLocation: string) => {
  if (!isBrowser) return;
  const pagePath = window.location.pathname;
  const parameters = { platform, page_path: pagePath, cta_location: ctaLocation,
    cta_id: `${slug(pagePath) || 'home'}_${platform}_${ctaLocation}` };
  (window as Window & { gtag?: (...args: unknown[]) => void }).gtag?.('event', 'cta_store_click', parameters);
  try {
    mixpanel.track('cta_store_click', parameters);
  } catch (error) {
    console.error('Mixpanel track error:', error);
  }
};

// Header events
export const trackWebsiteHeaderStoriesLogoClicked = () => {
  if (!isBrowser) return;
  try {
    mixpanel.track('website_header_stories_logo_clicked');
  } catch (error) {
    console.error('Mixpanel track error:', error);
  }
};

// Home page events
export const trackWebsiteHomepageVisited = () => {
  if (!isBrowser) return;
  try {
    mixpanel.track('website_homepage_visited');
  } catch (error) {
    console.error('Mixpanel track error:', error);
  }
};

export const trackWebsiteGooglePlayClicked = () => {
  if (!isBrowser) return;
  try {
    mixpanel.track('website_google_play_button_clicked');
  } catch (error) {
    console.error('Mixpanel track error:', error);
  }
};

export const trackWebsiteBottomStoriesLogoClicked = () => {
  if (!isBrowser) return;
  try {
    mixpanel.track('website_bottom_stories_logo_clicked');
  } catch (error) {
    console.error('Mixpanel track error:', error);
  }
};

export const trackWebsiteHandpickedStoryCardClicked = (storyId: string | number, storyTitle: string) => {
  if (!isBrowser) return;
  try {
    mixpanel.track('website_handpicked_story_card_clicked', {
      story_id: String(storyId),
      story_title: storyTitle,
    });
  } catch (error) {
    console.error('Mixpanel track error:', error);
  }
};

export const trackWebsiteLetsReadClicked = () => {
  if (!isBrowser) return;
  try {
    mixpanel.track('website_lets_read_button_clicked');
  } catch (error) {
    console.error('Mixpanel track error:', error);
  }
};

// Blogs page events
export const trackWebsiteBlogsPageVisited = () => {
  if (!isBrowser) return;
  try {
    mixpanel.track('website_blogs_page_visited');
  } catch (error) {
    console.error('Mixpanel track error:', error);
  }
};

export const trackWebsiteBlogCardClicked = (
  blogId: string | number,
  blogTitle: string,
  source: 'normal' | 'popular'
) => {
  if (!isBrowser) return;
  try {
    mixpanel.track('website_blog_card_clicked', {
      blog_id: String(blogId),
      blog_title: blogTitle,
      source,
    });
  } catch (error) {
    console.error('Mixpanel track error:', error);
  }
};

// MindfulNest Chatbot events
export const trackWebsiteChatbotOpened = () => {
  if (!isBrowser) return;
  try {
    mixpanel.track('website_mindfulNest_chatbot_opened');
  } catch (error) {
    console.error('Mixpanel track error:', error);
  }
};

export const trackWebsiteChatbotClosed = () => {
  if (!isBrowser) return;
  try {
    mixpanel.track('website_mindfulNest_chatbot_closed');
  } catch (error) {
    console.error('Mixpanel track error:', error);
  }
};

export const trackWebsiteChatbotQuerySubmitted = (query: string) => {
  if (!isBrowser) return;
  try {
    const trimmed = query.slice(0, 150);
    mixpanel.track('website_mindfulNest_chatbot_user_query_submitted', {
      query: trimmed,
      original_length: query.length,
      captured_length: trimmed.length,
    });
  } catch (error) {
    console.error('Mixpanel track error:', error);
  }
};

export const trackWebsiteChatbotTokensUsed = (tokensUsed: number, query: string) => {
  if (!isBrowser) return;
  try {
    const trimmedQuery = query.slice(0, 150);
    mixpanel.track('website_mindfulNest_chatbot_tokens_used', {
      tokens_used: tokensUsed,
      query: trimmedQuery,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Mixpanel track error:', error);
  }
};
