// Petits dessins façon feutre, un par cadeau.
(() => {
  const S = 'fill="none" stroke="#3d2436" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  const W = 'fill="#fffaf0"';
  const D = 'fill="#3d2436"';
  window.ICONS = {
    bottes: `
      <path ${D} d="M22 8h15v27l13 6c5 2 7 5 7 9v5H15v-9l7-4z"/>
      <path ${S} stroke="#fffaf0" d="M22 20h15M24 40l10 2"/>
      <path ${S} d="M15 55h42"/><path ${S} d="M17 55v4h8v-4"/>`,
    sac: `
      <path ${S} d="M20 26c0-14 24-14 24 0"/>
      <rect x="10" y="24" width="44" height="30" rx="9" ${D}/>
      <path ${S} stroke="#fffaf0" d="M14 34l6 6 6-6 6 6 6-6 6 6 6-6M14 44l6 6 6-6 6 6 6-6 6 6 6-6"/>`,
    pantalon: `
      <path ${W} ${S} d="M20 8h24l4 48H36l-4-30-4 30H16z"/>
      <path ${S} d="M20 15h24M32 15v10"/>
      <rect x="34" y="34" width="20" height="13" rx="3" fill="#fbe38e" stroke="#3d2436" stroke-width="3" transform="rotate(12 44 40)"/>
      <path ${S} d="M40 38l8 2" transform="rotate(12 44 40)"/>`,
    creoles: `
      <circle cx="22" cy="36" r="13" fill="none" stroke="#3d2436" stroke-width="5"/>
      <circle cx="44" cy="30" r="13" fill="none" stroke="#3d2436" stroke-width="5"/>
      <path ${S} d="M22 23v-8M44 17v-8"/>
      <path ${S} stroke="#fffaf0" stroke-width="2" d="M14 30a10 10 0 0 1 6-5M36 24a10 10 0 0 1 6-5"/>`,
    earcuff: `
      <path ${W} ${S} d="M36 6c13 0 20 10 20 21 0 9-5 13-9 17-3 3-3 6-3 9 0 5-4 8-9 8-6 0-9-4-9-9"/>
      <path ${S} d="M36 18c6 0 10 4 10 10 0 4-3 6-6 7"/>
      <path fill="none" stroke="#3d2436" stroke-width="5" stroke-linecap="round" d="M48 18c5 3 7 7 7 11"/>
      <circle cx="54" cy="34" r="3" ${D}/>`,
    brosse: `
      <rect x="27" y="34" width="12" height="26" rx="5" ${D}/>
      <rect x="22" y="6" width="22" height="30" rx="11" ${W} ${S}/>
      <g ${D}><circle cx="28" cy="14" r="2"/><circle cx="38" cy="14" r="2"/><circle cx="33" cy="20" r="2"/><circle cx="28" cy="26" r="2"/><circle cx="38" cy="26" r="2"/></g>
      <path ${S} stroke="#fffaf0" d="M33 42v6"/>
      <path ${S} d="M48 12c4 2 4 6 0 8M52 8c7 4 7 12 0 16"/>`,
    parfum: `
      <rect x="6" y="26" width="15" height="28" rx="5" fill="#f8c3d1" stroke="#3d2436" stroke-width="3"/>
      <rect x="25" y="20" width="15" height="34" rx="5" fill="#d9cff5" stroke="#3d2436" stroke-width="3"/>
      <rect x="44" y="28" width="15" height="26" rx="5" fill="#fcd2b0" stroke="#3d2436" stroke-width="3"/>
      <g ${D}><rect x="10" y="18" width="7" height="8" rx="2"/><rect x="29" y="12" width="7" height="8" rx="2"/><rect x="48" y="20" width="7" height="8" rx="2"/></g>`,
    batterie: `
      <rect x="16" y="6" width="32" height="52" rx="8" ${D}/>
      <path fill="#fbe38e" stroke="#fbe38e" stroke-width="2" stroke-linejoin="round" d="M35 16l-9 17h7l-3 14 10-19h-7z"/>
      <path ${S} stroke="#fffaf0" d="M28 52h8"/>`,
    mug: `
      <path fill="#f8c3d1" stroke="#3d2436" stroke-width="3" stroke-linejoin="round" d="M18 18h28l-3 38H21z"/>
      <rect x="15" y="10" width="34" height="9" rx="4" ${D}/>
      <path ${S} d="M46 26h4c4 0 6 3 6 7s-2 7-6 7h-5"/>
      <path ${S} d="M27 4c-2 2 2 3 0 5M36 3c-2 2 2 3 0 5"/>`,
    smiski: `
      <ellipse cx="32" cy="22" rx="14" ry="13" fill="#c6ead6" stroke="#3d2436" stroke-width="3"/>
      <path fill="#c6ead6" stroke="#3d2436" stroke-width="3" stroke-linejoin="round" d="M22 33c-2 8-3 16-1 24h22c2-8 1-16-1-24"/>
      <g ${D}><circle cx="27" cy="22" r="2"/><circle cx="37" cy="22" r="2"/></g>
      <path ${S} d="M22 42l-8-6M42 42l8-6M32 57v-8"/>
      <path ${S} stroke="#fbe38e" d="M8 12l3 3M54 10l-3 3M56 22h-4"/>`,
  };
})();
