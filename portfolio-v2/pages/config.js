// Use the public Edge Function only on the approved Pages origin.
window.portfolioEndpoint = location.origin === 'https://ankit-builds1.github.io'
  ? 'https://qfkhysuzbiogttwswuci.supabase.co/functions/v1/portfolio'
  : ''
// Keep email drafts and hide visit sharing until delivery is verified.
window.portfolioMailEnabled = false
