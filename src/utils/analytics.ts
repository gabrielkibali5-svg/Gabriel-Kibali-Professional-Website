export type AnalyticsEventName =
  | 'cta_click'
  | 'page_view'
  | 'strategy_call_submit'
  | 'contact_form_submit'
  | 'resource_preview_open'
  | 'resource_access_request'
  | 'project_view'
  | 'faq_toggle';

export function trackEvent(
  eventName: AnalyticsEventName,
  payload: Record<string, string | number | boolean> = {}
): void {
  if (typeof window === 'undefined') return;

  const eventPayload = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...payload,
  };

  // Push to Google Tag Manager / dataLayer if configured
  const win = window as unknown as {dataLayer?: Array<Record<string, unknown>>};
  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push(eventPayload);
  }

  // Dispatch standard CustomEvent for external listeners without surfacing UI logs
  window.dispatchEvent(new CustomEvent('gk_analytics', {detail: eventPayload}));
}
