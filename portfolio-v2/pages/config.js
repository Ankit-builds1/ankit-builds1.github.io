// Use the public Edge Function only on the approved Pages origin.
window.portfolioEndpoint = location.origin === 'https://ankit-builds1.github.io'
  ? 'https://qfkhysuzbiogttwswuci.supabase.co/functions/v1/portfolio'
  : ''
// Offer email inquiries and optional visit sharing only on the live site.
window.portfolioMailEnabled = Boolean(window.portfolioEndpoint)
