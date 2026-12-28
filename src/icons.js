const line = (d, size = 18) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ui = {
  moon: line('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>'),
  sun: line('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/>'),
  mute: line('<path d="M4 9.5v5h3.5L12 18.500V5.500L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/>'),
  sound: line('<path d="M4 9.500v5h3.500L12 18.500V5.500L7.500 9.500zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'),
  out: line('<path d="M7 17L17 7M9 7h8v8"/>', 14),
  point: '<svg viewBox="0 0 5 7" width="10" height="14" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 0h2v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-2v-1h1v-1h1v-1h1v-1h-1v-1h-1v-1h-1z"/></svg>', // flechita pixelada
  more: line('<path d="M5 12h14"/><path class="v" d="M12 5v14"/>', 14),
  // Los tres hitos: comunidad, lanzamientos y agentes.
  wins: [
    '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="14" cy="9.500" r="3.700"/><path d="M7 22.500c0-4 3-6.300 7-6.300s7 2.300 7 6.300M6.800 13.200a2.800 2.800 0 1 1 .8-5.200M2.500 20c0-2.400 1.300-4 3.300-4.600M21.200 13.200a2.800 2.800 0 1 0-.8-5.200M25.500 20c0-2.400-1.300-4-3.300-4.600"/></svg>',
    '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 17.500c0-6.500 4-12 13.500-13C22.500 14 17 18 10.500 18zM10.500 11.500H6L3.500 16l6 .5M16.500 17.500V22L12 24.500l-.5-6M7.500 20.500 4 24"/><circle cx="17" cy="11" r="1.900"/></svg>',
    '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="14" cy="14" r="10.500"/><path stroke-width="2.600" d="M11.300 10.500 10 14.800M17.300 10.500 16 14.800"/></svg>',
  ],
  play: '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M8 5.200v13.600a.8.8 0 0 0 1.200.7l11-6.800a.8.8 0 0 0 0-1.400l-11-6.800a.8.8 0 0 0-1.200.7z"/></svg>',
  prev: '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3 5 8l5 5"/></svg>',
  next: '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>',
  plus: '<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M6 1v10M1 6h10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
};
