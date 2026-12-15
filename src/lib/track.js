// Pushes a form-submission event to the GTM dataLayer.
// GTM uses `event` as the trigger; GA4, Google Ads and Meta tags fire on it.
// `user_data.email` feeds Google Ads Enhanced Conversions for Leads and
// Meta Advanced Matching (both hash it before sending).
export function trackFormSubmit(eventName, data) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    form_reason: data.get('reason') || undefined,
    user_data: { email: data.get('email') || undefined },
  });
}
