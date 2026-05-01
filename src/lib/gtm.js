/**
 * Wood Family Nomad - Forensic Analytics Engine
 * Decoupled tracking for GA4/GTM mastery.
 */

export const GTM_ID = 'GTM-TWDNOMAD'; // Placeholder GTM ID

export const pushToDataLayer = (event, params = {}) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event,
      ...params,
      timestamp: new Date().toISOString(),
      site_version: 'global_storyteller_v1',
    });
  } else {
    // Silently fail in non-browser environments
    console.log(`[GTM DEBUG] Event: ${event}`, params);
  }
};

// Specialized Event: Content Engagement
export const trackReadProgress = (slug, progress) => {
  pushToDataLayer('content_progress', {
    content_slug: slug,
    scroll_percent: progress,
  });
};

// Specialized Event: Destination Discovery
export const trackDestinationClick = (countryId) => {
  pushToDataLayer('destination_discovery', {
    country_id: countryId,
    click_source: 'nav_or_card',
  });
};

// Specialized Event: Family Attribution
export const trackAuthorClick = (authorId) => {
  pushToDataLayer('author_interaction', {
    author_id: authorId,
  });
};
