import { siFigma, siFramer, siClaude, siGithub, siSupabase, siVercel, siHtml5, siJavascript, siTelegram } from 'simple-icons';
export const brands = { figma: siFigma, framer: siFramer, claude: siClaude, github: siGithub, supabase: siSupabase, vercel: siVercel, html5: siHtml5, javascript: siJavascript, telegram: siTelegram };
export const brand = (k, size = 28) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><path d="${brands[k].path}"/></svg>`;
const line = (d, size = 18) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ui = {
  moon: line('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>'),
  sun: line('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/>'),
  mute: line('<path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/>'),
  sound: line('<path d="M4 9.500v5h3.500L12 18.500V5.500L7.500 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'),
  dice: line('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h.01M15 9h.01M9 15h.01M15 15h.01M12 12h.01"/>'),
  back: line('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  out: line('<path d="M7 17L17 7M9 7h8v8"/>', 16),
};
