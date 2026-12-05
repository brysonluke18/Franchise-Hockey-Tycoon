/* Franchise Hockey Tycoon — generated art: icons, player portraits, gear, team badges, crests, jerseys */
(function (G) {
  'use strict';
  const D = G.DATA;

  function hash(s) { let x = 2166136261; s = String(s); for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return x >>> 0; }
  function rng(seed) {
    let a = seed || 1;
    return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  }
  const pickR = (r, a) => a[Math.floor(r() * a.length)];

  // ---------------------------------------------------------------- icons (24px grid, currentColor)
  const I = {
    puck: '<ellipse cx="12" cy="10" rx="9" ry="4" fill="currentColor"/><path d="M3 10v4c0 2.2 4 4 9 4s9-1.8 9-4v-4c0 2.2-4 4-9 4s-9-1.8-9-4z" fill="currentColor" opacity=".7"/>',
    shard: '<path d="M12 2 20 9 12 22 4 9z" fill="currentColor"/><path d="M4 9h16M12 2 9 9l3 13 3-13z" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="1"/>',
    tape: '<path d="M3.2 9.6v4c0 2.6 3.9 4.6 8.8 4.6s8.8-2 8.8-4.6v-4" fill="currentColor" opacity=".62"/><ellipse cx="12" cy="9.6" rx="8.8" ry="4.6" fill="currentColor"/><ellipse cx="12" cy="9.6" rx="4.8" ry="2.4" fill="#000" fill-opacity=".6"/><path d="M17.6 16.9l1.2 5.1 2.4-.8-.8-5.6z" fill="currentColor" opacity=".9"/>',
    token: '<path d="M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z" fill="currentColor"/><path d="M9 7v10" stroke="rgba(0,0,0,.3)" stroke-dasharray="2 2"/>',
    team: '<path d="M8 3h8l2 2 4 2-2 5-2-1v10H6V11l-2 1-2-5 4-2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    practice: '<path d="M15 2 9 17c-.4 1-1.3 1.6-2.4 1.6H3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><ellipse cx="17" cy="19" rx="4" ry="1.8" fill="currentColor"/>',
    season: '<rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="12" cy="15.5" r="2" fill="currentColor"/>',
    store: '<path d="M5 8h14l-1 12H6z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    trophy: '<path d="M7 3h10v5a5 5 0 0 1-10 0z" fill="currentColor"/><path d="M7 5H4v1a3 3 0 0 0 3 3M17 5h3v1a3 3 0 0 1-3 3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 13h4l1 5H9z M7 19h10v2H7z" fill="currentColor"/>',
    whistle: '<circle cx="9" cy="14" r="6" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M13 9h8v4h-5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="9" cy="14" r="1.8" fill="currentColor"/>',
    jersey: '<path d="M8 3h8l2 2 4 2-2 5-2-1v10H6V11l-2 1-2-5 4-2z" fill="currentColor"/>',
    // hockey gear (a skate) and, separately, the settings cog
    gear: '<path d="M5 4h5.6l.5 6.2c3.4.6 6.6 1.6 8.4 3 .9.7 1.5 1.7 1.5 2.8V17H4.4z" fill="currentColor"/><path d="M2.6 20.2h17.8c.9 0 1.6-.6 1.6-1.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M6.6 17v3.2M18 17v3.2" stroke="currentColor" stroke-width="1.7"/>',
    cog: '<path fill-rule="evenodd" fill="currentColor" d="M19.55 9.69L22.44 10.16L22.44 13.84L19.55 14.31L18.98 15.71L20.68 18.08L18.08 20.68L15.71 18.98L14.31 19.55L13.84 22.44L10.16 22.44L9.69 19.55L8.29 18.98L5.92 20.68L3.32 18.08L5.02 15.71L4.45 14.31L1.56 13.84L1.56 10.16L4.45 9.69L5.02 8.29L3.32 5.92L5.92 3.32L8.29 5.02L9.69 4.45L10.16 1.56L13.84 1.56L14.31 4.45L15.71 5.02L18.08 3.32L20.68 5.92L18.98 8.29zM12 8.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2z"/>',
    star: '<path d="M12 2.5 14.8 9h6.7l-5.4 4.1 2 6.9L12 16l-6.1 4 2-6.9L2.5 9h6.7z" fill="currentColor"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z" fill="currentColor"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/>',
    swap: '<path d="M4 8h13l-3-3M20 16H7l3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>',
    pack: '<rect x="6" y="3" width="13" height="17" rx="2" fill="currentColor" opacity=".45" transform="rotate(8 12 12)"/><rect x="5" y="4" width="13" height="17" rx="2" fill="currentColor"/><path d="M11.5 9l1.3 2.7 3 .4-2.2 2 .6 3-2.7-1.5-2.7 1.5.6-3-2.2-2 3-.4z" fill="rgba(0,0,0,.35)"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor"/>',
    fuse: '<path d="M4 6h5v5H4zM15 6h5v5h-5zM9.5 15h5v5h-5z" fill="currentColor"/><path d="M6.5 11v2.5H12V15M17.5 11v2.5H12" fill="none" stroke="currentColor" stroke-width="1.5"/>',
    office: '<rect x="3" y="7" width="18" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12.5h18" fill="none" stroke="currentColor" stroke-width="1.8"/>',
    medal: '<path d="M7 2h4l2 6H9zM13 2h4l-2 6h-4z" fill="currentColor" opacity=".6"/><circle cx="12" cy="15" r="6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 12l1 2h2l-1.6 1.3.6 2.2L12 16.3l-2 1.2.6-2.2L9 14h2z" fill="currentColor"/>',
    wrench: '<path d="M14.5 3.5a5 5 0 0 0-5.4 6.6L3 16.2V21h4.8l6.1-6.1a5 5 0 0 0 6.6-5.4l-3 3-3-.6-.6-3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
    film: '<rect x="2.5" y="4.5" width="19" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 8l5.5 3-5.5 3z" fill="currentColor"/><path d="M8 20.5h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    skip: '<path d="M5 5l9 7-9 7zM16 5h3v14h-3z" fill="currentColor"/>',
    shield: '<path d="M12 2 20 5v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5z" fill="currentColor"/>',
    edit2: '<path d="M4 7h10M4 12h16M4 17h7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="18" cy="7" r="2.4" fill="currentColor"/><circle cx="15" cy="17" r="2.4" fill="currentColor"/>',
    plus: '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    up: '<path d="M12 20V6M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',
    check: '<path d="M5 12.5 10 17 19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
    close: '<path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    chev: '<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
    cone: '<path d="M12 3 18 19H6z" fill="currentColor"/><path d="M5 19h14v2H5z" fill="currentColor" opacity=".6"/><path d="M8.6 12h6.8" stroke="#fff" stroke-width="2"/>',
    net: '<path d="M3 20V6h18v14" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M3 10h18M3 14h18M8 6v14M12 6v14M16 6v14" stroke="currentColor" stroke-width=".9" opacity=".55"/>',
    pass: '<circle cx="5" cy="17" r="2.6" fill="currentColor"/><circle cx="19" cy="15" r="2.6" fill="currentColor"/><circle cx="12" cy="5" r="2.6" fill="currentColor"/><path d="M6.5 15 11 7M13.5 7l4 6" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2 2"/>',
    // a goalie mask from the front: shell with the face opening cut out, cat-eye cage, crown vents, throat guard
    mask: '<path fill-rule="evenodd" d="M12 1.6C8.3 1.6 5.8 4.3 5.7 8.4 5.6 11.7 6.2 14.5 7.4 16.8 8.6 19.1 10.3 20.8 12 20.8S15.4 19.1 16.6 16.8C17.8 14.5 18.4 11.7 18.3 8.4 18.2 4.3 15.7 1.6 12 1.6ZM8.1 8.7C9.3 8.1 10.6 7.8 12 7.8S14.7 8.1 15.9 8.7L15.6 12.8C15.3 14.8 13.9 16.4 12 17 10.1 16.4 8.7 14.8 8.4 12.8Z" fill="currentColor"/>' +
      '<path d="M12 7.8V17M8 10.4C9.4 11.7 10.7 12.1 12 12 13.3 12.1 14.6 11.7 16 10.4M8.6 14.2h6.8M10.2 11.9v4.4M13.8 11.9v4.4" fill="none" stroke="currentColor" stroke-width="1.05" stroke-linecap="round"/>' +
      '<g fill="rgba(0,0,0,.45)"><rect x="9.2" y="3.4" width="1" height="2.6" rx=".5" transform="rotate(20 9.7 4.7)"/><rect x="13.8" y="3.4" width="1" height="2.6" rx=".5" transform="rotate(-20 14.3 4.7)"/></g>' +
      '<path d="M9.4 20.2c1.6.9 3.6.9 5.2 0l-.3 2.6c-1.4.7-3.2.7-4.6 0z" fill="currentColor" opacity=".55"/>',
    // ---- season awards: one picture per award (awardIcon below)
    aw_goals: '<path d="M4.6 11.2 3.4 4.6l4.7 3.3L12 2.8l3.9 5.1 4.7-3.3-1.2 6.6z" fill="currentColor"/><circle cx="3.4" cy="4.4" r="1.2" fill="currentColor"/><circle cx="12" cy="2.5" r="1.2" fill="currentColor"/><circle cx="20.6" cy="4.4" r="1.2" fill="currentColor"/><path d="M4.6 12.2h14.8v1.6H4.6z" fill="currentColor"/>' +
      '<path d="M5 17.4v2.4c0 1.3 3.1 2.4 7 2.4s7-1.1 7-2.4v-2.4c0 1.3-3.1 2.4-7 2.4s-7-1.1-7-2.4z" fill="currentColor" opacity=".7"/><ellipse cx="12" cy="17.4" rx="7" ry="2.4" fill="currentColor"/>',
    // a puck sent off on a pass
    aw_assists: '<path d="M2.6 17.2v2.3c0 1.05 2.4 1.9 5.4 1.9s5.4-.85 5.4-1.9v-2.3c0 1.05-2.4 1.9-5.4 1.9s-5.4-.85-5.4-1.9z" fill="currentColor" opacity=".7"/><ellipse cx="8" cy="17.2" rx="5.4" ry="1.9" fill="currentColor"/>' +
      '<path d="M9.4 13.2C10.6 9.2 13.2 6.9 16.6 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M15.8 2.4 22 6.3l-5.9 4.1z" fill="currentColor" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/>',
    // a hockey net (diamond mesh) and its crease
    aw_gwins: '<path d="M5.7 12.9L9.7 16.9M5.7 9.7L12.9 16.9M7.1 7.9L16.1 16.9M10.3 7.9L18.3 15.9M13.5 7.9L18.3 12.7M16.7 7.9L18.3 9.5M7.3 7.9L5.7 9.5M10.5 7.9L5.7 12.7M13.7 7.9L5.7 15.9M16.9 7.9L7.9 16.9M18.3 9.7L11.1 16.9M18.3 12.9L14.3 16.9M18.3 16.1L17.5 16.9" stroke="currentColor" stroke-width=".85" opacity=".6"/>' +
      '<path d="M4.4 17.6V6.6h15.2v11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>' +
      '<path d="M4.4 18.4h15.2c0 2.6-3.4 4.2-7.6 4.2s-7.6-1.6-7.6-4.2z" fill="currentColor" opacity=".35"/><path d="M4.4 18.4c0 2.6 3.4 4.2 7.6 4.2s7.6-1.6 7.6-4.2" fill="none" stroke="currentColor" stroke-width="1.3"/>',
    aw_def: '<path fill-rule="evenodd" d="M12 2 20 5v6c0 5-3.5 8.5-8 11-4.5-2.5-8-6-8-11V5zM8.1 6.8h3.3c2.8 0 4.6 1.9 4.6 4.7s-1.8 4.7-4.6 4.7H8.1zM10.2 8.7v5.6h1.1c1.6 0 2.6-1.1 2.6-2.8s-1-2.8-2.6-2.8z" fill="currentColor"/>',
    // both ends of the rink
    aw_twoway: '<rect x="2.4" y="5.4" width="19.2" height="13.2" rx="5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 5.4v13.2" stroke="currentColor" stroke-width="1" opacity=".5"/>' +
      '<path d="M6.2 12h11.6M8.4 9.6 6 12l2.4 2.4M15.6 9.6 18 12l-2.4 2.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    // the big playoff cup: wide bowl on a banded barrel
    aw_pomvp: '<path d="M4.2 2.8h15.6c0 3.2-3.5 5.4-7.8 5.4S4.2 6 4.2 2.8z" fill="currentColor"/><path d="M10.4 8.1h3.2v2h-3.2z" fill="currentColor"/>' +
      '<rect x="7.8" y="10" width="8.4" height="9.4" rx="1" fill="currentColor"/><path d="M7.8 13.2h8.4M7.8 16.4h8.4" stroke="rgba(0,0,0,.4)" stroke-width=".9"/><path d="M6.8 19.4h10.4v2.4H6.8z" fill="currentColor"/>' +
      '<path d="M12 10.9l.7 1.3 1.4.2-1 1 .2 1.4-1.3-.7-1.3.7.2-1.4-1-1 1.4-.2z" fill="rgba(0,0,0,.45)"/>',
    mix: '<path d="M4 7h4l8 10h4M4 17h4l2-2.5M14 9.5 16 7h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M18 4l3 3-3 3M18 14l3 3-3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
    flame: '<path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5.5.3 1.5 1.2 2.3 2 1.5C12.8 7.6 12 5 12 2z" fill="currentColor"/>',
    dumbbell: '<path d="M2 10v4M5 7v10M19 7v10M22 10v4M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>'
  };
  function icon(name, size, cls) {
    const s = size || 18;
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" aria-hidden="true">' + (I[name] || '') + '</svg>';
  }
  // season award pictures by award key (old saves keep working: the key, not the stored icon name, picks the art)
  const AWARD_IC = { points: 'star', goals: 'aw_goals', assists: 'aw_assists', gwins: 'aw_gwins', mvp: 'trophy', def: 'aw_def', goalie: 'mask', twoway: 'aw_twoway', pomvp: 'aw_pomvp' };
  function awardIcon(k, size) { return icon(AWARD_IC[k] || 'trophy', size); }

  // ---------------------------------------------------------------- gear (32px grid)
  const GEAR = {
    stick: '<path d="M22 3 12.5 23.5c-.6 1.3-1.9 2.1-3.3 2.1H4.5a1.6 1.6 0 0 0 0 3.2h5.4c2.6 0 5-1.5 6.1-3.9L25.5 4.6z" fill="currentColor"/><path d="M20.2 7.2l3 1.4M18.6 10.6l3 1.4" stroke="rgba(0,0,0,.35)" stroke-width="1.6"/>',
    skates: '<path d="M7 4h7l1 9 8 3c2 .8 3 2.2 3 4v2H6z" fill="currentColor"/><path d="M4 26h23" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M9 25v-3M22 25v-3" stroke="currentColor" stroke-width="2"/><path d="M8.5 8h5M8.5 11h5" stroke="rgba(0,0,0,.35)" stroke-width="1.5"/>',
    gloves: '<path d="M8 28V15l-2-7a2 2 0 0 1 3.8-1.2L11 11V5a2 2 0 0 1 4 0v6-7a2 2 0 0 1 4 0v7-5a2 2 0 0 1 4 0v12c0 3-1 5-3 6v4z" fill="currentColor"/><path d="M8 22h12" stroke="rgba(0,0,0,.35)" stroke-width="2"/>',
    helmet: '<path d="M5 19C5 10 10 5 17 5s11 5 11 13v3h-6l-2-4h-8v6H8z" fill="currentColor"/><path d="M12 9c3-1.6 8-1.4 11 1" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="1.6"/><path d="M20 21h9" stroke="currentColor" stroke-width="2"/>',
    pads: '<rect x="5" y="4" width="9" height="24" rx="3" fill="currentColor"/><rect x="18" y="4" width="9" height="24" rx="3" fill="currentColor"/><path d="M5 11h9M5 17h9M18 11h9M18 17h9" stroke="rgba(0,0,0,.3)" stroke-width="1.6"/>',
    glove: '<path d="M6 13a10 10 0 0 1 20 0v6c0 5-4 9-9 9h-2c-5 0-9-4-9-9z" fill="currentColor"/><path d="M11 9c2 4 2 8 0 12M16 7v14M21 9c-2 4-2 8 0 12" fill="none" stroke="rgba(0,0,0,.3)" stroke-width="1.5"/>',
    blocker: '<rect x="6" y="4" width="20" height="17" rx="3" fill="currentColor"/><path d="M12 21h8v7h-8z" fill="currentColor" opacity=".75"/><path d="M10 9h12M10 14h12" stroke="rgba(0,0,0,.3)" stroke-width="1.6"/>'
  };
  function gearIcon(slot, color, size) {
    const s = size || 28;
    return '<svg class="gi" viewBox="0 0 32 32" width="' + s + '" height="' + s + '" style="color:' + (color || 'currentColor') + '" aria-hidden="true">' + (GEAR[slot] || GEAR.stick) + '</svg>';
  }

  // ---------------------------------------------------------------- crests & jerseys
  // Each crest is drawn in three layers: the silhouette (main colour), cut-out detail (background colour)
  // and a top layer back in the main colour (a bear's nose, for instance). Keys stay the same for saves.
  const CREST = {
    shield: ['<path d="M50 5 88 17v33c0 25-18 39-38 46C30 89 12 75 12 50V17z"/>',
      '<path d="M50 14 80 23v12L50 26 20 35V23z"/><path d="M22 46 50 37l28 9v10L50 47l-28 9z"/>', ''],
    circle: ['<ellipse cx="58" cy="40" rx="34" ry="13"/><rect x="24" y="40" width="68" height="22"/><ellipse cx="58" cy="62" rx="34" ry="13"/><rect x="2" y="36" width="16" height="5" rx="2.5"/><rect x="6" y="48" width="12" height="5" rx="2.5"/><rect x="2" y="60" width="16" height="5" rx="2.5"/>',
      '<ellipse cx="58" cy="40" rx="28" ry="9" fill="none" stroke="currentColor" stroke-width="3"/>', ''],
    diamond: ['<path d="M50 3 97 50 50 97 3 50z"/>',
      '<path d="M50 19 81 50 50 81 19 50z" fill="none" stroke="currentColor" stroke-width="5"/><path d="M50 36 64 50 50 64 36 50z"/>', ''],
    star: ['<path d="M50 4 62 37h35L69 58l11 35-30-21-30 21 11-35L3 37h35z"/>',
      '<path d="M50 28 56 44h17L59 54l5 17-14-10-14 10 5-17-14-10h17z"/>', ''],
    wing: ['<ellipse cx="70" cy="62" rx="24" ry="9"/><rect x="46" y="62" width="48" height="12"/><ellipse cx="70" cy="74" rx="24" ry="9"/>' +
      '<path d="M58 60C42 56 22 46 4 26c9 2 18 4 26 3C20 23 13 15 9 5c13 8 26 12 39 13-4-6-5-10-5-15 13 9 22 24 25 41C62 50 60 56 58 60z"/>',
      '<path d="M18 30c12 9 26 16 40 22M30 18c10 11 20 20 32 30M46 14c6 9 12 20 16 30" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><ellipse cx="70" cy="62" rx="18" ry="5.5" fill="none" stroke="currentColor" stroke-width="2.5"/>', ''],
    anchor: ['<circle cx="50" cy="13" r="10"/><rect x="45" y="21" width="10" height="62"/><rect x="28" y="30" width="44" height="9" rx="4.5"/>' +
      '<path d="M12 54 22 46l8 13h-6c3 13 13 21 26 22 13-1 23-9 26-22h-6l8-13 10 8c-2 23-19 40-38 41C31 94 14 77 12 54z"/>',
      '<circle cx="50" cy="13" r="4.5"/>', ''],
    bolt: ['<path d="M62 2 18 56h26L32 98 84 38H56L72 2z"/>', '<path d="M60 12 36 46h16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>', ''],
    leaf: ['<path d="M50 3 58 19l8-4-2 21 14-12 2 8 14-2-6 14 8 4-22 16 4 8-24-4v28h-8V68l-24 4 4-8L4 48l8-4-6-14 14 2 2-8 14 12-2-21 8 4z"/>', '', ''],
    bear: ['<circle cx="22" cy="26" r="14"/><circle cx="78" cy="26" r="14"/><ellipse cx="50" cy="57" rx="37" ry="35"/>',
      '<circle cx="22" cy="26" r="6.5"/><circle cx="78" cy="26" r="6.5"/><ellipse cx="36" cy="50" rx="4.5" ry="5"/><ellipse cx="64" cy="50" rx="4.5" ry="5"/><ellipse cx="50" cy="71" rx="16" ry="13"/>',
      '<path d="M42 63c0-3 4-5 8-5s8 2 8 5-4 6-8 6-8-3-8-6z"/><path d="M50 69v6M43 78c4 3 10 3 14 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>'],
    wolf: ['<path d="M12 4 38 28h24L88 4l2 42c0 16-12 30-24 40L50 98 34 86C22 76 10 62 10 46z"/>',
      '<path d="M20 15 34 30l-12 4zM80 15 66 30l12 4z"/><path d="M26 47l16 4-2 5-14-4zM74 47l-16 4 2 5 14-4z"/><path d="M42 78h16l-8 9z"/><path d="M50 36v34" fill="none" stroke="currentColor" stroke-width="3" opacity=".6"/>', ''],
    hawk: ['<path d="M22 96c-2-14-6-24-14-32l14-2C16 54 12 48 6 42h18C26 24 42 10 60 10c18 0 32 12 36 30 1 10-5 18-12 22 2-8 0-12-4-14l-10 2c-4 16-10 30-14 46z"/>',
      '<circle cx="66" cy="30" r="5.5"/><path d="M50 22h30l-4 5H52z"/><path d="M78 42c5 2 10 2 16 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>', '<circle cx="67" cy="30" r="2.2"/>'],
    flame: ['<path d="M50 2c8 18 26 26 28 50 2 24-12 44-28 44S20 82 20 62c0-16 10-24 14-34 4 10 8 14 12 12 4-10 0-22 4-38z"/>',
      '<path d="M50 48c6 10 14 16 12 30-2 10-8 14-12 14-6 0-12-6-12-14 0-10 8-14 12-30z"/>', ''],
    crown: ['<path d="M8 76 14 28l20 22 16-34 16 34 20-22 6 48z"/><rect x="8" y="80" width="84" height="12" rx="3"/>', '<circle cx="50" cy="62" r="6"/><circle cx="28" cy="65" r="4"/><circle cx="72" cy="65" r="4"/>', ''],
    mountain: ['<path d="M2 88 36 24l16 27 12-19 34 56z"/>', '<path d="M36 24 27 41l6-3 4 5 5-6zM64 32l-7 11 4-1 3 3 4-3z"/>', ''],
    sticks: ['<path d="M14 6l10-2 46 66 14 2 6 10-24-2z"/><path d="M86 6 76 4 30 70l-14 2-6 10 24-2z"/><ellipse cx="50" cy="90" rx="14" ry="5"/>', '', ''],
    wave: ['<path d="M4 72c10-30 34-52 62-52 14 0 24 6 30 14-12-4-24-2-32 6 10 0 18 4 22 12-16-6-34 0-40 20z"/><path d="M4 80h92v12H4z"/>', '<path d="M4 86c15-6 30 6 46 0s31-6 46 0" fill="none" stroke="currentColor" stroke-width="3"/>', '']
  };
  // c: main colour, bg: the colour behind the crest (used for cut-outs; a darker tint when unknown)
  // measured once: moves and scales each emblem so its real outline is centred in the 100x100 box (92 units across)
  const CREST_FIT = { shield: [-0.55, -1.05, 1.011], circle: [1.96, -2.13, 1.022], diamond: [1.06, 1.06, 0.979], star: [1.06, 2.53, 0.979], wing: [-0.09, 6.04, 1.022], anchor: [0, 1, 1], bolt: [1.13, 2.08, 0.958], leaf: [0.54, 1.03, 0.989], bear: [-4.76, -6.95, 1.095], wolf: [1.06, 0.09, 0.979], hawk: [-2.13, -4.11, 1.021], flame: [1.95, 2.04, 0.979], crown: [-4.76, -9.13, 1.095], mountain: [2.1, -3.65, 0.958], sticks: [-0.55, -0.04, 1.011], wave: [0, -6, 1] };
  function crestInner(kind, c, bg) {
    const cr = CREST[kind] || CREST.shield, b = bg || 'rgba(0,0,0,.38)';
    return '<g transform="translate(' + (CREST_FIT[kind] || CREST_FIT.shield).slice(0, 2).join(' ') + ') scale(' + (CREST_FIT[kind] || CREST_FIT.shield)[2] + ')">' + '<g fill="' + c + '">' + cr[0] + '</g><g fill="' + b + '" color="' + b + '">' + cr[1] + '</g><g fill="' + c + '" color="' + c + '">' + cr[2] + '</g>' + '</g>';
  }
  function crestSVG(kind, c, size, bg) {
    const s = size || 30;
    return '<svg viewBox="0 0 100 100" width="' + s + '" height="' + s + '" aria-hidden="true">' + crestInner(kind, c, bg) + '</svg>';
  }
  let jseq = 0;
  // team logo: the crest set in a roundel, a shield, or on its own, with the club abbreviation
  function logoSVG(k, size) {
    const s = size || 60, st = k.lstyle || 'roundel', ab = (k.abbr || '').slice(0, 3).toUpperCase();
    const crest = (col, bg, sc, tx, ty) => '<g transform="translate(' + tx + ' ' + ty + ') scale(' + sc + ')">' + crestInner(k.crest, col, bg) + '</g>';
    const txt = (y, fs, col) => ab ? '<text x="50" y="' + y + '" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="' + fs + '" letter-spacing="1.5" fill="' + col + '">' + ab + '</text>' : '';
    let h = '<svg viewBox="0 0 100 100" width="' + s + '" height="' + s + '" aria-hidden="true">';
    if (st === 'shield') {
      h += '<path d="M50 3 93 16v34c0 27-20 41-43 47C27 91 7 77 7 50V16z" fill="' + k.c3 + '"/>' +
        '<path d="M50 9 87 20v30c0 23-17 35-37 41C30 85 13 73 13 50V20z" fill="' + k.c1 + '"/>' +
        (ab ? '<path d="M13 63h74v11H13z" fill="' + k.c2 + '"/>' + crest(k.c2, k.c1, 0.42, 29, 17) + txt(72.5, 11, k.c1) : crest(k.c2, k.c1, 0.5, 25, 22));
    } else if (st === 'crest') {
      // the emblem on its own, with a keyline so it reads on any background
      h += '<g transform="translate(50 50) scale(1.07) translate(-50 -50)">' + crestInner(k.crest, k.c3, k.c3) + '</g>' + crest(k.c1, k.c2, 0.92, 4, 4);
    } else {
      h += '<circle cx="50" cy="50" r="48" fill="' + k.c3 + '"/><circle cx="50" cy="50" r="43" fill="' + k.c1 + '"/>' +
        '<circle cx="50" cy="50" r="35" fill="none" stroke="' + k.c2 + '" stroke-width="2"/>' +
        (ab ? crest(k.c2, k.c1, 0.46, 27, 15) + txt(81, 12, k.c2) : crest(k.c2, k.c1, 0.56, 22, 22));
    }
    return h + '</svg>';
  }
  // a hockey sweater: boxy body, sleeves angled down to the cuffs, laced V-neck collar, elbow and hem stripes
  const J_BODY = 'M58 10H92l28 9c11 4 18 11 20 22l8 47-25 10-9-38 2 96c0 4-3 6-6 6H40c-3 0-6-2-6-6l2-96-9 38L2 88l8-47c2-11 9-18 20-22z';
  // a band across the left sleeve, parallel to the cuff, `up` units above it; mirrored for the right sleeve
  function sleeveBand(up, h, col) {
    const a = 'M' + (2 + up * 0.05).toFixed(2) + ' ' + (88 - up) + 'l25 10v' + (-h) + 'l-25-10z';
    return '<path d="' + a + '" fill="' + col + '"/><path d="' + a + '" fill="' + col + '" transform="translate(150 0) scale(-1 1)"/>';
  }
  function jerseySVG(k, w, num) {
    const W = w || 150, H = Math.round(W * 1.12), id = 'jc' + (++jseq), p = k.pattern;
    const hem = (y, h, col) => '<rect x="0" y="' + y + '" width="150" height="' + h + '" fill="' + col + '"/>';
    const SH = 'M30 19 58 10v20L34 44 12 54l-4-6c2-14 10-24 22-29z';
    let marks = '';
    if (p === 'plain') marks = hem(140, 6, k.c2) + sleeveBand(12, 6, k.c2) + sleeveBand(0, 6, k.c3);
    if (p === 'yoke') marks = '<path d="M0 0h150v44c-22 9-48 12-75 12S22 53 0 44z" fill="' + k.c2 + '"/><path d="M0 44c22 9 48 12 75 12s53-3 75-12v4c-22 9-48 12-75 12S22 57 0 48z" fill="' + k.c3 + '"/>' + hem(138, 7, k.c2) + sleeveBand(14, 7, k.c2);
    if (p === 'double') marks = hem(122, 8, k.c2) + hem(134, 8, k.c3) + hem(146, 6, k.c2) + sleeveBand(22, 6, k.c2) + sleeveBand(14, 6, k.c3) + sleeveBand(6, 5, k.c2);
    if (p === 'shoulder') marks = '<path d="' + SH + '" fill="' + k.c2 + '"/><path d="' + SH + '" fill="' + k.c2 + '" transform="translate(150 0) scale(-1 1)"/>' + hem(136, 10, k.c2) + sleeveBand(10, 10, k.c2);
    if (p === 'barber') { for (let i = 0; i < 6; i++) marks += hem(70 + i * 15, 7, i % 2 ? k.c3 : k.c2); marks += sleeveBand(20, 7, k.c2) + sleeveBand(5, 7, k.c3); }
    if (p === 'sash') marks = '<path d="M18 16h22l100 128v18h-18z" fill="' + k.c3 + '"/><path d="M24 16h12l104 132v8h-8z" fill="' + k.c2 + '"/>' + hem(146, 6, k.c2) + sleeveBand(10, 7, k.c2);
    return '<svg viewBox="0 0 150 168" width="' + W + '" height="' + H + '" aria-hidden="true">' +
      '<defs><clipPath id="' + id + '"><path d="' + J_BODY + '"/></clipPath></defs>' +
      '<path d="' + J_BODY + '" fill="' + k.c1 + '"/>' +
      '<g clip-path="url(#' + id + ')">' + marks +
      // side seams and armpit creases so it reads as cloth
      '<path d="M36 60c1 30 0 62-2 100M114 60c-1 30 0 62 2 100" stroke="rgba(0,0,0,.18)" stroke-width="3" fill="none"/>' +
      '<path d="M27 98 36 60M123 98 114 60" stroke="rgba(0,0,0,.25)" stroke-width="2" fill="none"/></g>' +
      // laced V-neck collar
      '<path d="M56 9h38L75 40z" fill="' + k.c3 + '"/><path d="M63 11h24L75 32z" fill="' + k.c1 + '"/>' +
      '<path d="M67 16h16M69 21h12M71 26h8" stroke="' + k.c2 + '" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="' + J_BODY + '" fill="none" stroke="' + k.c3 + '" stroke-width="3" stroke-linejoin="round"/>' +
      (num != null
        ? '<text x="75" y="110" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="50" fill="' + k.c2 + '" stroke="' + k.c3 + '" stroke-width="2.5" paint-order="stroke">' + num + '</text>'
        : '<g transform="translate(75 84) scale(.54) translate(-50 -50)">' + crestInner(k.crest, k.c3, k.c3) + '</g><g transform="translate(51 60) scale(.48)">' + crestInner(k.crest, k.c2, k.c1) + '</g>') +
      '</svg>';
  }

  const SKIN = ['#f5d2b6', '#ecbb94', '#d9a073', '#bb7f52', '#8f5c38', '#5f3b23'];
  const HAIR = ['#1b1410', '#3a2516', '#5e3a1e', '#8c5a26', '#c99b52', '#d9c08a', '#7d7d7d', '#a3401f'];
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.round(((n >> 16) & 255) * f), g = Math.round(((n >> 8) & 255) * f), b = Math.round((n & 255) * f);
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }
  // ---------------------------------------------------------------- portraits
  // Every skater wears the same team helmet and visor; hair, hair colour, beard and skin are the player's own look.
  // Goalies wear a painted mask with a cat-eye cage; the mask style is their look.
  const HAIR_STYLES = ['short', 'buzz', 'flow', 'mullet', 'curly', 'long', 'ponytail', 'braid', 'bun'];
  const HAIR_N = { short: 'Short', buzz: 'Buzz', flow: 'Flow', mullet: 'Mullet', curly: 'Curly', long: 'Long', ponytail: 'Ponytail', braid: 'Braid', bun: 'Bun' };
  const BEARDS = ['none', 'stubble', 'goatee', 'mustache', 'full', 'playoff'];
  const BEARD_N = { none: 'None', stubble: 'Stubble', goatee: 'Goatee', mustache: 'Mustache', full: 'Full', playoff: 'Playoff' };
  // goalie mask (64px portrait grid): a wide dome that comes down as cheek pieces and a chin cup,
  // a big shield-shaped opening for the cage, and a trim band round the opening
  const GM_SHELL = 'M32 7C41.6 7 48.4 12.6 48.6 22C48.8 26.4 48.4 30 47.6 33C46.8 37 45 41.4 42.6 44.6C39.6 48.6 35.8 50.4 32 50.4C28.2 50.4 24.4 48.6 21.4 44.6C19 41.4 17.2 37 16.4 33C15.6 30 15.2 26.4 15.4 22C15.6 12.6 22.4 7 32 7Z';
  const GM_OPEN = 'M20 21.2C23.8 20 27.8 19.6 32 19.6S40.2 20 44 21.2C44.2 25 44 28.8 43.2 32.2C42.2 38 37.6 43.6 32 43.8C26.4 43.6 21.8 38 20.8 32.2C20 28.8 19.8 25 20 21.2Z';
  const GM_TRIM = 'M18.4 19.8C22.8 18.4 27.4 17.8 32 17.8S41.2 18.4 45.6 19.8C45.9 24.8 45.7 29 44.8 32.7C44 39.4 38.8 45.6 32 45.8C25.2 45.6 20 39.4 19.2 32.7C18.3 29 18.1 24.8 18.4 19.8Z';
  const MASKS = ['team', 'white', 'black', 'chrome', 'gold'];
  const MASK_N = { team: 'Team', white: 'White', black: 'Black', chrome: 'Chrome', gold: 'Gold' };
  // the look a player is born with: seeded from id and nation, so it never changes unless edited
  function defaultLook(p) {
    const r = rng(hash(p.id + '|' + p.nat));
    const nordic = ['SE', 'FI', 'NO', 'DK', 'IS', 'LV', 'EE', 'RU', 'DE', 'CZ', 'SK', 'CH', 'AT'].indexOf(p.nat) >= 0;
    const asian = ['JP', 'KR', 'CN', 'KZ'].indexOf(p.nat) >= 0;
    const skin = nordic ? Math.floor(r() * 3) : asian ? 1 + Math.floor(r() * 2) : Math.floor(r() * 9) % SKIN.length;
    const hc = nordic && r() < 0.5 ? 3 + Math.floor(r() * 3) : asian ? Math.floor(r() * 2) : Math.floor(r() * HAIR.length);
    const hair = pickR(r, ['short', 'short', 'flow', 'flow', 'buzz', 'mullet', 'curly', 'long']);
    const beard = pickR(r, ['none', 'none', 'none', 'stubble', 'stubble', 'goatee', 'mustache', 'full']);
    if (p.g === 'f') return { skin, hc, hair: pickR(r, ['ponytail', 'ponytail', 'ponytail', 'braid', 'braid', 'bun', 'long', 'flow', 'short', 'curly']), beard: 'none', mask: 'team' };
    return { skin, hc, hair, beard, mask: 'team' };
  }
  function lookOf(p) { return Object.assign(defaultLook(p), p.look || {}); }

  // ------------------------------------------------------------ Mythical portraits
  // each Mythical has its own drawing (64 x 64, inside the same round frame as player portraits)
  const MYTH_ART = {
    sasquatch: (c1, c2, J) =>
      '<path d="M5 42l7-19 7 19zM45 44l8-21 8 21z" fill="#1f3a2a" opacity=".75"/>' +
      '<path d="M13 32c0-15 8-24 19-24s19 9 19 24c0 8-2 13-5 17H18c-3-4-5-9-5-17z" fill="#5a3a20"/>' + J +
      '<path d="M16 28c0-13 7-20 16-20s16 7 16 20c0 10-6 17-16 17s-16-7-16-17z" fill="#6b4a2b"/>' +
      '<path d="M18 17l-4-5 6 1.4zM46 17l4-5-6 1.4zM27 9.4l1-4.4 4 3 4-3 1 4.4z" fill="#6b4a2b"/>' +
      '<ellipse cx="32" cy="31.5" rx="10" ry="10.5" fill="#a77b52"/>' +
      '<path d="M21.6 25.4c3.2-2.6 6.8-3 10.4-1.4 3.6-1.6 7.2-1.2 10.4 1.4l-.6 2.6c-3.2-1.8-6.4-2-9.8-.4-3.4-1.6-6.6-1.4-9.8.4z" fill="#3b2414"/>' +
      '<circle cx="27.8" cy="29.6" r="1.4" fill="#1a1008"/><circle cx="36.2" cy="29.6" r="1.4" fill="#1a1008"/>' +
      '<path d="M29.2 33.4c1.8-1.1 3.8-1.1 5.6 0-.4 1.8-1.5 2.7-2.8 2.7s-2.4-.9-2.8-2.7z" fill="#3b2414"/>' +
      '<path d="M27.6 38.8c2.8 1.3 5.9 1.3 8.8 0" stroke="#3b2414" stroke-width="1.3" fill="none" stroke-linecap="round"/>',
    visitor: (c1, c2, J) =>
      '<g fill="#fff" opacity=".75"><circle cx="9" cy="15" r=".9"/><circle cx="55" cy="11" r="1.1"/><circle cx="52" cy="28" r=".7"/><circle cx="11" cy="31" r=".7"/><circle cx="18" cy="6" r=".6"/></g>' + J +
      '<path d="M28.6 39h6.8v9h-6.8z" fill="#6fae52"/>' +
      '<path d="M32 6.5c11.4 0 17.6 7 17.6 17.4 0 9.4-7.4 19.6-17.6 22.6-10.2-3-17.6-13.2-17.6-22.6C14.4 13.5 20.6 6.5 32 6.5z" fill="#8fd16a"/>' +
      '<path d="M23.6 12c3.2-2.2 7.2-3.2 10.6-2.6-4.2.5-7.4 2.2-9.6 4.8z" fill="#fff" opacity=".4"/>' +
      '<path d="M18.8 25.4c1-4.4 5.4-6.6 10.4-5.4.6 4.4-2.6 8.8-7.6 9.4-1.8-.6-2.8-2.2-2.8-4z" fill="#0b0f14"/>' +
      '<path d="M45.2 25.4c-1-4.4-5.4-6.6-10.4-5.4-.6 4.4 2.6 8.8 7.6 9.4 1.8-.6 2.8-2.2 2.8-4z" fill="#0b0f14"/>' +
      '<circle cx="23.4" cy="22.8" r="1.1" fill="#fff" opacity=".85"/><circle cx="40.6" cy="22.8" r="1.1" fill="#fff" opacity=".85"/>' +
      '<circle cx="31" cy="33.6" r=".6" fill="#3d6b2a"/><circle cx="33" cy="33.6" r=".6" fill="#3d6b2a"/>' +
      '<path d="M29.6 38c1.6.7 3.2.7 4.8 0" stroke="#3d6b2a" stroke-width="1.1" fill="none" stroke-linecap="round"/>',
    pope: () =>
      '<circle cx="32" cy="17" r="17" fill="#ffe9a8" opacity=".28"/>' +
      '<path d="M5 66C7 51 18 45.5 32 45.5S57 51 59 66z" fill="#f4f1ea"/>' +
      '<path d="M8 58c7-6 15-9 24-9s17 3 24 9" stroke="#e2dccd" stroke-width="1.2" fill="none"/>' +
      '<path d="M25.6 46.4 22.4 66M38.4 46.4 41.6 66" stroke="#d9ae3f" stroke-width="3.4"/>' +
      '<path d="M32 50.5v8.5M28.8 53.2h6.4" stroke="#d9ae3f" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M27 38h10v9c-1.6 1.6-3.4 2.4-5 2.4s-3.4-.8-5-2.4z" fill="#dcb89c"/>' +
      '<ellipse cx="21.6" cy="32" rx="1.8" ry="2.8" fill="#e8c4a8"/><ellipse cx="42.4" cy="32" rx="1.8" ry="2.8" fill="#e8c4a8"/>' +
      '<ellipse cx="32" cy="32" rx="10.2" ry="11.6" fill="#f0d2b8"/>' +
      '<path d="M21.2 25.6 23 8.4c3-3 6-4.8 9-5.8 3 1 6 2.8 9 5.8l1.8 17.2c-7.2-2-14.4-2-21.6 0z" fill="#fbfaf6"/>' +
      '<path d="M21.5 22.4c7-2 14-2 21 0l.3 3.2c-7.2-2-14.4-2-21.6 0z" fill="#d9ae3f"/>' +
      '<path d="M32 9.2v8.6M28.6 12.4h6.8" stroke="#d9ae3f" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M26.2 31.6c1-1.1 2.8-1.1 3.8 0M34 31.6c1-1.1 2.8-1.1 3.8 0" stroke="#5a4636" stroke-width="1.2" fill="none" stroke-linecap="round"/>' +
      '<circle cx="25.6" cy="35.4" r="1.8" fill="#f2a0a0" opacity=".45"/><circle cx="38.4" cy="35.4" r="1.8" fill="#f2a0a0" opacity=".45"/>' +
      '<path d="M28.4 38.2c2.3 1.7 4.9 1.7 7.2 0" stroke="#9a5a4a" stroke-width="1.2" fill="none" stroke-linecap="round"/>',
    groque: (c1, c2, J) => J +
      '<rect x="27" y="40" width="10" height="8" fill="#7b8794"/><path d="M27 43h10M27 45.6h10" stroke="#5d6b7d" stroke-width=".8"/>' +
      '<rect x="13.6" y="23" width="4" height="9" rx="1.6" fill="#5d6b7d"/><rect x="46.4" y="23" width="4" height="9" rx="1.6" fill="#5d6b7d"/>' +
      '<rect x="17" y="13" width="30" height="29" rx="7" fill="#a7b2bd"/>' +
      '<rect x="17" y="34" width="30" height="8" rx="4" fill="#8a96a3"/>' +
      '<rect x="20.4" y="22" width="23.2" height="9.4" rx="4.7" fill="#0d1620"/>' +
      '<circle cx="27" cy="26.7" r="3.4" fill="#5fe3ff" opacity=".3"/><circle cx="37" cy="26.7" r="3.4" fill="#5fe3ff" opacity=".3"/>' +
      '<circle cx="27" cy="26.7" r="2" fill="#9ff0ff"/><circle cx="37" cy="26.7" r="2" fill="#9ff0ff"/>' +
      '<path d="M25 35.8h14M25 38.4h14" stroke="#5d6b7d" stroke-width="1.3" stroke-linecap="round"/>' +
      '<circle cx="20" cy="38" r=".9" fill="#5d6b7d"/><circle cx="44" cy="38" r=".9" fill="#5d6b7d"/>' +
      '<path d="M18 17c0-7.4 6.2-11.6 14-11.6S46 9.6 46 17z" fill="' + c1 + '"/>' +
      '<path d="M22 8.6v8M27 6.4v10.6M32 5.6v11.4M37 6.4v10.6M42 8.6v8" stroke="rgba(0,0,0,.18)" stroke-width="1"/>' +
      '<rect x="16.6" y="14.4" width="30.8" height="5.4" rx="2.7" fill="' + c2 + '"/>' +
      '<circle cx="32" cy="5" r="3.4" fill="' + c2 + '"/>',
    yeti: (c1, c2, J) =>
      '<g fill="#fff" opacity=".8"><circle cx="8" cy="14" r="1.1"/><circle cx="56" cy="20" r="1.2"/><circle cx="12" cy="40" r=".9"/><circle cx="54" cy="40" r=".8"/><circle cx="50" cy="6" r=".8"/></g>' + J +
      '<path d="M17 18.6c-4.4-4-5.6-9.4-3.4-12.8 1.2 4.2 3.4 6.4 7.6 8.4zM47 18.6c4.4-4 5.6-9.4 3.4-12.8-1.2 4.2-3.4 6.4-7.6 8.4z" fill="#c9b79a"/>' +
      '<path d="M14 30c0-14 8-22 18-22s18 8 18 22c0 9-7 16-18 16s-18-7-18-16z" fill="#eef3f7"/>' +
      '<g fill="#eef3f7"><circle cx="15" cy="34" r="4.2"/><circle cx="49" cy="34" r="4.2"/><circle cx="18.4" cy="42" r="3.8"/><circle cx="45.6" cy="42" r="3.8"/><circle cx="25" cy="9.6" r="3.4"/><circle cx="39" cy="9.6" r="3.4"/><circle cx="32" cy="7.6" r="3.6"/></g>' +
      '<path d="M22 26.4c0-3.2 4-5.2 10-5.2s10 2 10 5.2v6c0 6-4 10.2-10 10.2s-10-4.2-10-10.2z" fill="#8fa3b8"/>' +
      '<path d="M24.4 25.8l5 1.3M39.6 25.8l-5 1.3" stroke="#3b4a5a" stroke-width="1.5" stroke-linecap="round"/>' +
      '<circle cx="27.4" cy="29" r="1.5" fill="#0e1720"/><circle cx="36.6" cy="29" r="1.5" fill="#0e1720"/>' +
      '<path d="M30.4 32.6h3.2l-1.6 1.6z" fill="#3b4a5a"/>' +
      '<path d="M26.8 36.2c3.2 1.7 7.2 1.7 10.4 0-.6 2.8-2.7 4.2-5.2 4.2s-4.6-1.4-5.2-4.2z" fill="#2a3440"/>' +
      '<path d="M28.2 36.8l.9 2.2.9-2zM35.8 36.8l-.9 2.2-.9-2z" fill="#fff"/>',
    chupacabra: (c1, c2, J) =>
      '<circle cx="51" cy="12" r="6.4" fill="#f6e9b0" opacity=".85"/>' + J +
      '<path d="M27 38h10v10H27z" fill="#56664a"/>' +
      '<path d="M20 21l-2.4-9.4 6.4 6zM26 15V4.6l5.2 8.4zM33.6 13.6 37 4.4l2 9.4zM41 16.6l5.4-7.2-1 9.2z" fill="#3e4a35"/>' +
      '<path d="M19.4 22.4 10.6 12.6l11.8 4.2zM44.6 22.4l8.8-9.8-11.8 4.2z" fill="#6f7f5a"/>' +
      '<path d="M18 26c0-8 6-13 14-13s14 5 14 13c0 4-1 7-3 9l-4 8c-2 2-4.2 3-7 3s-5-1-7-3l-4-8c-2-2-3-5-3-9z" fill="#6f7f5a"/>' +
      '<path d="M24 36c2 4 5 6 8 6s6-2 8-6" fill="#8a9a72" opacity=".6"/>' +
      '<path d="M21.6 25.6l7.6 2.2-1 3.6c-3.2.4-5.8-1.6-6.6-5.8zM42.4 25.6l-7.6 2.2 1 3.6c3.2.4 5.8-1.6 6.6-5.8z" fill="#ff3b3b"/>' +
      '<ellipse cx="26.6" cy="28.8" rx=".6" ry="1.4" fill="#1a0505"/><ellipse cx="37.4" cy="28.8" rx=".6" ry="1.4" fill="#1a0505"/>' +
      '<circle cx="30" cy="36.6" r="1" fill="#2a3322"/><circle cx="34" cy="36.6" r="1" fill="#2a3322"/>' +
      '<path d="M26 40c4 2.2 8 2.2 12 0" stroke="#2a3322" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
      '<path d="M28 40.6l1.1 3.2 1-2.8zM36 40.6l-1.1 3.2-1-2.8z" fill="#fff"/>',
    nessie: (c1, c2) =>
      '<rect width="64" height="64" fill="#9cc7e0" opacity=".25"/>' +
      '<path d="M43 50c2-7.4 11-7.4 13 0z" fill="#3f8f5a"/>' +
      '<path d="M12 66c0-15 4-27 12-35 3.4-3.4 4.6-8.4 6.4-12.6l9.4 2.4c-2 6.2-4.4 10.4-8.4 15.4-6.2 7.4-9.4 17.4-9.4 29.8z" fill="#3f8f5a"/>' +
      '<path d="M22.4 64c0-11 2.4-20.4 7.6-27" stroke="#9fd49a" stroke-width="2.6" fill="none" opacity=".55" stroke-linecap="round"/>' +
      '<path d="M26 31.6l10.4 4.6" stroke="' + c1 + '" stroke-width="4.4" stroke-linecap="round"/>' +
      '<path d="M26.4 31.8l9.6 4.2" stroke="' + c2 + '" stroke-width="1.2" stroke-dasharray="2 2"/>' +
      '<path d="M34.4 35.4l-1.8 8.4 3.6.6 1.2-8.2z" fill="' + c1 + '"/>' +
      '<path d="M29.4 14.6c2-5.4 8.2-7.6 13.6-5.6 4.4 1.8 6.6 6 4.6 9.4-2 3.2-6.4 3.4-10.6 3.2l-7.8-1.4z" fill="#4aa368"/>' +
      '<circle cx="40.2" cy="12.8" r="1.5" fill="#0b1a10"/><circle cx="40.7" cy="12.3" r=".5" fill="#fff"/>' +
      '<circle cx="46" cy="14.4" r=".6" fill="#1f4a2c"/>' +
      '<path d="M40.4 18c2.2.5 4.4 0 5.8-1.2" stroke="#1f4a2c" stroke-width="1.1" fill="none" stroke-linecap="round"/>' +
      '<path d="M33 9.6l1-3.4 1.6 3zM36.6 8.4l1.4-3 1 3.2z" fill="#3f8f5a"/>' +
      '<rect y="46" width="64" height="18" fill="#1d5b86"/>' +
      '<path d="M0 47c4-2 8-2 12 0s8 2 12 0 8-2 12 0 8 2 12 0 8-2 16 0" stroke="#7fc4ec" stroke-width="1.6" fill="none"/>' +
      '<path d="M4 54c3-1.4 6-1.4 9 0M40 56c3-1.4 6-1.4 9 0" stroke="#4f9ccc" stroke-width="1.2" fill="none" stroke-linecap="round"/>',
    santa: () =>
      '<path d="M5 66C7 51 18 45.5 32 45.5S57 51 59 66z" fill="#c8102e"/>' +
      '<path d="M28.6 46h6.8v20h-6.8z" fill="#f4f6f8"/><circle cx="32" cy="56" r="1.1" fill="#1a1a1a"/><circle cx="32" cy="61.6" r="1.1" fill="#1a1a1a"/>' +
      '<path d="M27 37h10v9H27z" fill="#e0b498"/>' +
      '<ellipse cx="32" cy="29.4" rx="10.2" ry="10.4" fill="#f2cdb0"/>' +
      '<path d="M19.6 29.6c0 12.4 5.2 21 12.4 21s12.4-8.6 12.4-21c-3 4.2-7.2 5.4-12.4 5.4s-9.4-1.2-12.4-5.4z" fill="#f4f6f8"/>' +
      '<g fill="#f4f6f8"><circle cx="21" cy="38" r="3"/><circle cx="43" cy="38" r="3"/><circle cx="25" cy="45" r="3.2"/><circle cx="39" cy="45" r="3.2"/><circle cx="32" cy="49.4" r="3.4"/></g>' +
      '<path d="M23.6 33.4c3-2.2 6.2-2.2 8.4 0 2.2-2.2 5.4-2.2 8.4 0-2 2.6-5.2 2.8-8.4 1.1-3.2 1.7-6.4 1.5-8.4-1.1z" fill="#fff"/>' +
      '<circle cx="32" cy="31.2" r="2.1" fill="#e8907a"/>' +
      '<circle cx="25" cy="31.4" r="2.1" fill="#f08a8a" opacity=".55"/><circle cx="39" cy="31.4" r="2.1" fill="#f08a8a" opacity=".55"/>' +
      '<path d="M26 27.6c1-1.1 2.5-1.1 3.4 0M34.6 27.6c1-1.1 2.5-1.1 3.4 0" stroke="#3a2a20" stroke-width="1.1" fill="none" stroke-linecap="round"/>' +
      '<g fill="none" stroke="#c9a24a" stroke-width=".8"><circle cx="27.7" cy="28" r="2.8"/><circle cx="36.3" cy="28" r="2.8"/><path d="M30.5 28h3"/></g>' +
      '<path d="M20.4 22C22.4 10 30.4 5.6 38.4 7.6c5 1.2 8.2 5 10.2 11.2l-4 2.4c-1.2-4-3.2-6.2-6-7.2l1 8z" fill="#c8102e"/>' +
      '<rect x="19.4" y="19.4" width="25.4" height="5.4" rx="2.7" fill="#f4f6f8"/>' +
      '<circle cx="47.6" cy="21.4" r="3.2" fill="#f4f6f8"/>',
    grandma: (c1, c2) =>
      '<path d="M5 66C7 51 18 45.5 32 45.5S57 51 59 66z" fill="' + c1 + '"/>' +
      '<path d="M5 66C7 51 18 45.5 32 45.5S57 51 59 66" fill="none" stroke="' + c2 + '" stroke-width="1" opacity=".5" stroke-dasharray="1.5 1.5"/>' +
      '<path d="M25.4 46.2 32 54l6.6-7.8z" fill="#fbf7ee"/>' +
      '<path d="M32 54v12" stroke="rgba(0,0,0,.25)" stroke-width="1"/><circle cx="30" cy="58" r=".9" fill="' + c2 + '"/><circle cx="30" cy="62.4" r=".9" fill="' + c2 + '"/>' +
      '<ellipse cx="32" cy="25.6" rx="13" ry="13" fill="#c9ccd2"/>' +
      '<circle cx="32" cy="10.4" r="5.6" fill="#c9ccd2"/><path d="M27.6 10.4c2.6 1.6 6.2 1.6 8.8 0" stroke="#a9adb5" stroke-width="1" fill="none"/>' +
      '<path d="M27 37h10v9c-1.6 1.6-3.4 2.4-5 2.4s-3.4-.8-5-2.4z" fill="#e2b8a0"/>' +
      '<g fill="#fbf7ee" stroke="#d8d2c2" stroke-width=".3"><circle cx="26.4" cy="47.6" r="1.1"/><circle cx="28.4" cy="49.2" r="1.1"/><circle cx="30.6" cy="50.2" r="1.1"/><circle cx="33" cy="50.2" r="1.1"/><circle cx="35.4" cy="49.4" r="1.1"/><circle cx="37.6" cy="47.8" r="1.1"/></g>' +
      '<ellipse cx="32" cy="30" rx="9.6" ry="11" fill="#f3d3bc"/>' +
      '<path d="M22.4 26.4c1-6.2 5-9.4 9.6-9.4s8.6 3.2 9.6 9.4c-2-3.2-5-4.6-9.6-4.6s-7.6 1.4-9.6 4.6z" fill="#d7dae0"/>' +
      '<circle cx="27.6" cy="30.2" r=".9" fill="#3a2a2a"/><circle cx="36.4" cy="30.2" r=".9" fill="#3a2a2a"/>' +
      '<g fill="none" stroke="#7a5c9e" stroke-width="1.1"><circle cx="27.6" cy="30.2" r="3.1"/><circle cx="36.4" cy="30.2" r="3.1"/><path d="M30.7 30h2.6"/></g>' +
      '<path d="M25 27.4l-1 .4M39 27.4l1 .4" stroke="#a08070" stroke-width=".7"/>' +
      '<circle cx="25.4" cy="35" r="2" fill="#f2a0a0" opacity=".55"/><circle cx="38.6" cy="35" r="2" fill="#f2a0a0" opacity=".55"/>' +
      '<path d="M28.4 36.6c2.3 1.7 4.9 1.7 7.2 0" stroke="#a05a5a" stroke-width="1.2" fill="none" stroke-linecap="round"/>' +
      '<circle cx="50" cy="52.4" r="7.4" fill="#d9a35b" stroke="#b57d3a" stroke-width="1"/>' +
      '<g fill="#4a2c16"><circle cx="47.4" cy="50" r="1.2"/><circle cx="52.2" cy="49.4" r="1"/><circle cx="50.4" cy="54.4" r="1.2"/><circle cx="53.8" cy="53.4" r=".9"/><circle cx="46.8" cy="54.8" r=".8"/></g>',
    rastaman: (c1, c2, J) =>
      '<rect width="64" height="64" fill="#1f7a3a" opacity=".18"/>' +
      '<g fill="#2a1a10"><rect x="14" y="22" width="5" height="26" rx="2.5"/><rect x="18.4" y="24" width="4.6" height="27" rx="2.3"/><rect x="45" y="22" width="5" height="26" rx="2.5"/><rect x="41" y="24" width="4.6" height="27" rx="2.3"/></g>' + J +
      '<path d="M27 37h10v10c-1.6 1.6-3.4 2.4-5 2.4s-3.4-.8-5-2.4z" fill="#56331c"/>' +
      '<ellipse cx="32" cy="30" rx="10" ry="11" fill="#6b4226"/>' +
      '<g fill="#2a1a10"><rect x="20.4" y="22" width="4.4" height="20" rx="2.2"/><rect x="39.2" y="22" width="4.4" height="20" rx="2.2"/></g>' +
      '<path d="M18 22c0-9 6-15 14-15s14 6 14 15c0 2-1 3-2 3H20c-1 0-2-1-2-3z" fill="#c8102e"/>' +
      '<path d="M18.6 17.6c3-5.4 7.8-8.6 13.4-8.6s10.4 3.2 13.4 8.6z" fill="#f2c200"/>' +
      '<path d="M22 11.6c2.8-2.6 6.2-3.8 10-3.8s7.2 1.2 10 3.8z" fill="#1f9a4a"/>' +
      '<rect x="19" y="21.4" width="26" height="3.6" rx="1.8" fill="#1f9a4a"/>' +
      '<path d="M26 29.4c1-1 2.6-1 3.6 0M34.4 29.4c1-1 2.6-1 3.6 0" stroke="#1a0f08" stroke-width="1.2" fill="none" stroke-linecap="round"/>' +
      '<path d="M30.6 33.4c.9.6 1.9.6 2.8 0" stroke="#3a2214" stroke-width="1" fill="none" stroke-linecap="round"/>' +
      '<path d="M26.6 36.6c3.2 2.6 7.6 2.6 10.8 0-1 2.6-3 4-5.4 4s-4.4-1.4-5.4-4z" fill="#fff"/>' +
      '<path d="M24 38c1 4 4 6.6 8 6.6s7-2.6 8-6.6c-1.4 1.6-3 2.4-4 2.4-1 1.6-2.4 2.4-4 2.4s-3-.8-4-2.4c-1 0-2.6-.8-4-2.4z" fill="#2a1a10"/>',
    raptor: (c1, c2, J) =>
      '<path d="M0 50c10-4 20-5 32-4s22 3 32 0v14H0z" fill="#c9a66b" opacity=".35"/>' + J +
      '<path d="M26 34c-1 5 0 9 2 13h9c1-5 0-9-2-13z" fill="#5f7440"/>' +
      '<path d="M20 20l-4-6 6 3zM22 16l-2-7 5 5zM26 14l0-7 3 6z" fill="#b5562e"/>' +
      '<path d="M18 27c0-8 5-13 12-13 5 0 8 2 12 5l13 4c2.4.7 2.6 3.6.4 4.6L42 32c-3 4-7 6-12 6-7 0-12-4-12-11z" fill="#7a8f4a"/>' +
      '<path d="M22 20c3-2 6-3 9-2M21 25c4-2 8-2 11-1" stroke="#5f7440" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M30 31l25-3.6" stroke="#3e4d2a" stroke-width="1.1"/>' +
      '<path d="M33 30.6l1.2 2.4 1.2-2.6 1.2 2.4 1.2-2.6 1.2 2.4 1.2-2.6 1.2 2.4 1.2-2.6 1.2 2.2 1.2-2.6" stroke="#fff" stroke-width=".9" fill="none" stroke-linejoin="round"/>' +
      '<ellipse cx="33.6" cy="22.4" rx="3" ry="2.6" fill="#ffd23f"/><ellipse cx="33.8" cy="22.4" rx=".8" ry="2.2" fill="#111"/>' +
      '<path d="M30 19.4l7 1.4" stroke="#3e4d2a" stroke-width="1.4" stroke-linecap="round"/>' +
      '<circle cx="52" cy="24.4" r=".7" fill="#3e4d2a"/>',
    krampus: (c1, c2, J) =>
      '<rect width="64" height="64" fill="#2a0e0e" opacity=".35"/>' + J +
      '<g fill="none" stroke="#9aa3ad" stroke-width="1.6"><ellipse cx="14" cy="52" rx="2.6" ry="1.8"/><ellipse cx="19" cy="49.6" rx="2.6" ry="1.8"/><ellipse cx="24.6" cy="48.4" rx="2.6" ry="1.8"/><ellipse cx="44" cy="49" rx="2.6" ry="1.8"/><ellipse cx="49.6" cy="51" rx="2.6" ry="1.8"/></g>' +
      '<path d="M20 18C14 14 11 7 13 1c3 6 7 8 12 10zM44 18c6-4 9-11 7-17-3 6-7 8-12 10z" fill="#d8cbb0"/>' +
      '<path d="M15 6l4 2M14 10l5 1.6M49 6l-4 2M50 10l-5 1.6" stroke="#a89878" stroke-width="1"/>' +
      '<path d="M14 30c0-13 8-21 18-21s18 8 18 21c0 10-8 17-18 17s-18-7-18-17z" fill="#2b1d14"/>' +
      '<g fill="#2b1d14"><path d="M14 30l-5 4 6 1zM50 30l5 4-6 1zM24 44l2 6 3-5zM40 44l-2 6-3-5z"/></g>' +
      '<path d="M22 24c0-4 4-6 10-6s10 2 10 6v8c0 6-4 10-10 10s-10-4-10-10z" fill="#8a2a1e"/>' +
      '<path d="M23.6 24.6l6 2M40.4 24.6l-6 2" stroke="#1a0d08" stroke-width="1.8" stroke-linecap="round"/>' +
      '<ellipse cx="27.6" cy="28" rx="2.2" ry="1.6" fill="#ffd23f"/><ellipse cx="36.4" cy="28" rx="2.2" ry="1.6" fill="#ffd23f"/>' +
      '<circle cx="27.6" cy="28" r=".8" fill="#111"/><circle cx="36.4" cy="28" r=".8" fill="#111"/>' +
      '<path d="M26 35c4 2 8 2 12 0-1 3-3 4.6-6 4.6s-5-1.6-6-4.6z" fill="#1a0d08"/>' +
      '<path d="M27 35.4l1 2.4 1-2.2zM37 35.4l-1 2.4-1-2.2z" fill="#fff"/>' +
      '<path d="M31 37.6c-.6 5 .4 9 3 12 1.6-.6 2-2 1.4-3.6-1.6-2.4-2-5.2-1.6-8.4z" fill="#e04a5a"/>',
    wizard: (c1, c2) =>
      '<g fill="#ffe9a8"><circle cx="9" cy="16" r=".9"/><circle cx="55" cy="30" r="1"/><circle cx="52" cy="9" r=".7"/></g>' +
      '<path d="M5 66C7 51 18 45.5 32 45.5S57 51 59 66z" fill="#3b3f8f"/>' +
      '<path d="M53 66V30" stroke="#7a5230" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="53" cy="27" r="4.6" fill="#9ff0ff" opacity=".35"/><circle cx="53" cy="27" r="2.8" fill="#bff6ff"/>' +
      '<path d="M27 37h10v9H27z" fill="#e0b498"/>' +
      '<ellipse cx="32" cy="29.6" rx="9.6" ry="10" fill="#f0cdb0"/>' +
      '<path d="M22 31c0 13 4.6 25 10 25s10-12 10-25c-3 4-6 5-10 5s-7-1-10-5z" fill="#eef1f5"/>' +
      '<path d="M24.4 33.6c2.6-1.8 5.4-1.8 7.6 0 2.2-1.8 5-1.8 7.6 0-2 2.4-4.8 2.6-7.6 1.2-2.8 1.4-5.6 1.2-7.6-1.2z" fill="#fff"/>' +
      '<path d="M23.6 25.6c2.4-1.6 4.6-1.8 6.6-.8M40.4 25.6c-2.4-1.6-4.6-1.8-6.6-.8" stroke="#eef1f5" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<circle cx="27.6" cy="28.4" r="1.2" fill="#1d2a44"/><circle cx="36.4" cy="28.4" r="1.2" fill="#1d2a44"/>' +
      '<path d="M31 31.6c.6 1 1.4 1 2 0" stroke="#b88a70" stroke-width="1" fill="none"/>' +
      '<path d="M14 23.4C22 21 42 21 50 23.4L46 26c-8-1.8-20-1.8-28 0z" fill="#2e3278"/>' +
      '<path d="M19 23C23 15 28 8 36 1c-1 7 1 13 7 21.4C35 21 27 21 19 23z" fill="#3b3f8f"/>' +
      '<g fill="#ffd23f"><path d="M28 14l.8 1.8 2 .2-1.5 1.3.5 2-1.8-1-1.8 1 .5-2-1.5-1.3 2-.2z"/><circle cx="36" cy="10" r=".9"/><circle cx="33" cy="19" r=".8"/></g>',
    leprechaun: (c1, c2, J) =>
      '<path d="M-4 40C4 18 26 8 44 12s26 20 26 32" stroke="#ff5a5a" stroke-width="2.4" fill="none" opacity=".55"/><path d="M-1 42C7 22 27 13 44 16s22 18 23 28" stroke="#ffd23f" stroke-width="2.4" fill="none" opacity=".55"/><path d="M2 44C10 26 28 18 44 20s19 16 20 25" stroke="#4cc36b" stroke-width="2.4" fill="none" opacity=".55"/>' +
      '<path d="M5 66C7 51 18 45.5 32 45.5S57 51 59 66z" fill="#1f8a3c"/><path d="M29 46l3 8 3-8z" fill="#fff"/><rect x="18" y="57" width="28" height="3.4" fill="#2a1a10"/><rect x="29.4" y="56" width="5.2" height="5.4" rx="1" fill="none" stroke="#ffd23f" stroke-width="1.2"/>' +
      '<path d="M27 37h10v9H27z" fill="#e8b496"/>' +
      '<ellipse cx="32" cy="30" rx="10" ry="10.4" fill="#f6cdb0"/>' +
      '<path d="M21 31c0 10 5 17 11 17s11-7 11-17c-3 3-6 4-11 4s-8-1-11-4z" fill="#e2702a"/>' +
      '<path d="M25 33.6c2.4-1.4 4.8-1.4 7 0 2.2-1.4 4.6-1.4 7 0-2 2-4.6 2.2-7 1-2.4 1.2-5 1-7-1z" fill="#c95a1c"/>' +
      '<circle cx="27.6" cy="28.4" r="1.2" fill="#1a3a1a"/><circle cx="36.4" cy="28.4" r="1.2" fill="#1a3a1a"/>' +
      '<path d="M25 25.6l4-1M39 25.6l-4-1" stroke="#c95a1c" stroke-width="1.3" stroke-linecap="round"/>' +
      '<circle cx="24.6" cy="31.6" r="1.8" fill="#f08a8a" opacity=".5"/><circle cx="39.4" cy="31.6" r="1.8" fill="#f08a8a" opacity=".5"/>' +
      '<path d="M29.6 31c.8.6 1.6.8 2.4.8s1.6-.2 2.4-.8" stroke="#d08a70" stroke-width="1" fill="none"/>' +
      '<rect x="15" y="19.4" width="34" height="3.6" rx="1.8" fill="#16702f"/>' +
      '<path d="M21 20l1.6-13h18.8L43 20z" fill="#1f8a3c"/>' +
      '<rect x="22" y="15.4" width="20" height="3.6" fill="#2a1a10"/><rect x="29.4" y="14.6" width="5.2" height="5.2" rx="1" fill="none" stroke="#ffd23f" stroke-width="1.3"/>' +
      '<g fill="#4cc36b"><circle cx="51" cy="52" r="2"/><circle cx="54" cy="52" r="2"/><circle cx="52.5" cy="49.6" r="2"/></g><path d="M52.5 53v4" stroke="#2f8a48" stroke-width="1"/>',
    mummy: (c1, c2, J) =>
      '<g fill="#c9a66b" opacity=".35"><path d="M2 54l14-24 14 24z"/><path d="M38 54l12-20 12 20z"/></g>' + J +
      '<path d="M27 37h10v10H27z" fill="#d9cfb4"/>' +
      '<path d="M20 28c0-12 5-19 12-19s12 7 12 19c0 9-5 16-12 16s-12-7-12-16z" fill="#e6dcc0"/>' +
      '<g stroke="#b8ab88" stroke-width="1.1" fill="none" stroke-linecap="round"><path d="M21 16c5 2 15 2 22-1M20.4 21c7 2 16 1 23-2M20 33c8 2 16 1 24-2M21 38c6 3 14 3 22 0M22.6 42c5 2 12 2 18-1M32 9.4c3 1 6 3 9 6"/></g>' +
      '<path d="M21 24.6c7 1.6 15 1.6 22 0v5.6c-7 1.6-15 1.6-22 0z" fill="#3a2c1c"/>' +
      '<circle cx="27.4" cy="27.4" r="1.8" fill="#ffe27a"/><circle cx="36.6" cy="27.4" r="1.8" fill="#ffe27a"/>' +
      '<circle cx="27.4" cy="27.4" r=".7" fill="#3a2c1c"/><circle cx="36.6" cy="27.4" r=".7" fill="#3a2c1c"/>' +
      '<path d="M41 40c3 4 4 9 2 14" stroke="#e6dcc0" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
    gnome: (c1, c2, J) =>
      '<g fill="#4cc36b" opacity=".5"><ellipse cx="8" cy="60" rx="10" ry="6"/><ellipse cx="56" cy="60" rx="10" ry="6"/></g>' +
      '<g fill="#ff7aa8"><circle cx="9" cy="50" r="2.4"/><circle cx="55" cy="48" r="2.4"/></g><g fill="#ffe27a"><circle cx="9" cy="50" r=".9"/><circle cx="55" cy="48" r=".9"/></g>' + J +
      '<path d="M27 38h10v8H27z" fill="#e8b496"/>' +
      '<ellipse cx="32" cy="32" rx="9.4" ry="9" fill="#f6cdb0"/>' +
      '<path d="M21.6 34c0 10 4.6 16 10.4 16s10.4-6 10.4-16c-3 3-6 4-10.4 4s-7.4-1-10.4-4z" fill="#f4f6f8"/>' +
      '<path d="M25.6 36c2-1.4 4.2-1.4 6.4 0 2.2-1.4 4.4-1.4 6.4 0-1.8 2-4 2.2-6.4 1-2.4 1.2-4.6 1-6.4-1z" fill="#fff"/>' +
      '<circle cx="32" cy="33" r="2.8" fill="#f2a08a"/>' +
      '<circle cx="27.8" cy="30" r="1.1" fill="#1d2a44"/><circle cx="36.2" cy="30" r="1.1" fill="#1d2a44"/>' +
      '<path d="M25.6 27.4c1.4-.8 2.8-1 4-.6M38.4 27.4c-1.4-.8-2.8-1-4-.6" stroke="#f4f6f8" stroke-width="1.4" fill="none" stroke-linecap="round"/>' +
      '<path d="M20.4 26C22 16 27 6 34 2c2 8 6 16 9.6 24z" fill="#d7263d"/>' +
      '<path d="M20 25.4c7.6-2 16.4-2 24 0l-.4 2.6c-7.6-1.6-15.6-1.6-23.2 0z" fill="#a81d2f"/>',
    odin: (c1, c2, J) =>
      '<g fill="#1a1a22"><path d="M6 16c2-3 5-3 7-1-1 1-2 3-1 5-2-2-4-2-6-4z"/><path d="M58 18c-2-3-5-3-7-1 1 1 2 3 1 5 2-2 4-2 6-4z"/></g>' +
      '<path d="M5 66C7 51 18 45.5 32 45.5S57 51 59 66z" fill="#5b6470"/><path d="M5 66C7 51 18 45.5 32 45.5S57 51 59 66" stroke="#2c3038" stroke-width="1.4" fill="none"/>' +
      '<path d="M12 56c6-6 13-9 20-9s14 3 20 9" stroke="#8a6a3a" stroke-width="2.4" fill="none"/>' +
      '<path d="M27 37h10v9H27z" fill="#e0b498"/>' +
      '<ellipse cx="32" cy="30" rx="10" ry="10.6" fill="#f0cdb0"/>' +
      '<path d="M21 31c0 13 5 22 11 22s11-9 11-22c-3 4-6 5-11 5s-8-1-11-5z" fill="#c9ccd2"/>' +
      '<path d="M28 44l4 6 4-6" stroke="#a9adb5" stroke-width="1" fill="none"/>' +
      '<path d="M24.6 33.4c2.6-1.6 5.2-1.6 7.4 0 2.2-1.6 4.8-1.6 7.4 0-2 2.2-4.8 2.4-7.4 1.2-2.6 1.2-5.4 1-7.4-1.2z" fill="#dfe2e6"/>' +
      '<circle cx="36.4" cy="28.4" r="1.3" fill="#1d3a66"/>' +
      '<path d="M24 25.6l8.6 6.4" stroke="#1a1a1a" stroke-width="1"/><ellipse cx="27.6" cy="28.4" rx="2.8" ry="2.2" fill="#1a1a1a"/>' +
      '<path d="M34.4 25.8c1.4-1 2.8-1.2 4.2-.6" stroke="#a9adb5" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
      '<path d="M19.6 24c0-9 5.4-14 12.4-14s12.4 5 12.4 14z" fill="#9aa3ad"/>' +
      '<path d="M19 22.6h26v3H19z" fill="#6e7781"/><path d="M32 10v12" stroke="#6e7781" stroke-width="2"/>' +
      '<path d="M20 17c-4-1-7-4-8-9 4 1 7 3 9 6zM44 17c4-1 7-4 8-9-4 1-7 3-9 6z" fill="#f4f6f8"/>',
    broccoli: (c1, c2, J) =>
      '<g fill="#7fd06a" opacity=".35"><circle cx="8" cy="12" r="3"/><circle cx="56" cy="40" r="2.4"/></g>' + J +
      '<path d="M25 30c0 6 1 12 2 18h10c1-6 2-12 2-18z" fill="#a8d88a"/>' +
      '<path d="M28 34v12M32 33v14M36 34v12" stroke="#8cc26c" stroke-width="1"/>' +
      '<g fill="#2f7a2f"><circle cx="20" cy="22" r="7"/><circle cx="44" cy="22" r="7"/><circle cx="26" cy="13" r="7.4"/><circle cx="38" cy="13" r="7.4"/><circle cx="32" cy="9" r="6.4"/><circle cx="32" cy="22" r="8"/><circle cx="16" cy="29" r="5"/><circle cx="48" cy="29" r="5"/></g>' +
      '<g fill="#3f9a3c"><circle cx="22" cy="18" r="3"/><circle cx="30" cy="11" r="3"/><circle cx="40" cy="15" r="3.2"/><circle cx="45" cy="25" r="2.4"/><circle cx="19" cy="27" r="2.4"/><circle cx="35" cy="22" r="2.6"/></g>' +
      '<g fill="#57b44f"><circle cx="24" cy="15" r="1.2"/><circle cx="33" cy="8" r="1.2"/><circle cx="42" cy="19" r="1.2"/><circle cx="27" cy="24" r="1"/></g>' +
      '<circle cx="28.6" cy="35.4" r="1.4" fill="#1d2a14"/><circle cx="35.4" cy="35.4" r="1.4" fill="#1d2a14"/>' +
      '<circle cx="29" cy="35" r=".45" fill="#fff"/><circle cx="35.8" cy="35" r=".45" fill="#fff"/>' +
      '<path d="M28.6 40c2 1.8 4.8 1.8 6.8 0" stroke="#2f5a22" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
      '<circle cx="26.6" cy="38.4" r="1.4" fill="#f2a0a0" opacity=".45"/><circle cx="37.4" cy="38.4" r="1.4" fill="#f2a0a0" opacity=".45"/>',
    marvin: (c1, c2, J) => J +
      '<path d="M27 37h10v10c-1.6 1.6-3.4 2.4-5 2.4s-3.4-.8-5-2.4z" fill="#e0ae92"/>' +
      '<ellipse cx="21.6" cy="31" rx="1.8" ry="2.8" fill="#e8b89c"/><ellipse cx="42.4" cy="31" rx="1.8" ry="2.8" fill="#e8b89c"/>' +
      '<ellipse cx="32" cy="30.6" rx="10.4" ry="11.4" fill="#f0c4a6"/>' +
      '<path d="M22 26c0-5 4-8 10-8s10 3 10 8c-1.6-1.6-3-2.2-4.4-2.4-1.6 1-3.6 1.4-5.6 1.4s-4-.4-5.6-1.4c-1.4.2-2.8.8-4.4 2.4z" fill="#7a5a3a"/>' +
      '<path d="M19.6 22.6C20 14 25 9.6 32 9.6S44 14 44.4 22.6z" fill="' + c1 + '"/>' +
      '<rect x="27" y="12" width="10" height="7" rx="1.4" fill="#f4f6f8"/><path d="M29 15.6h6" stroke="' + c1 + '" stroke-width="1.2"/>' +
      '<path d="M18 22.4c6-1.6 22-1.6 28 0 2.4.6 7 2 8.4 3.6-8-1.4-28-1.6-36.4-1.2z" fill="' + c2 + '"/>' +
      '<g fill="none" stroke="#3a3a3a" stroke-width="1"><rect x="24.4" y="28" width="6.4" height="4.6" rx="1.6"/><rect x="33.2" y="28" width="6.4" height="4.6" rx="1.6"/><path d="M30.8 30h2.4"/></g>' +
      '<circle cx="27.6" cy="30.4" r="1" fill="#2a2a2a"/><circle cx="36.4" cy="30.4" r="1" fill="#2a2a2a"/>' +
      '<path d="M26.6 36.2c2-1.4 3.8-1.6 5.4-.6 1.6-1 3.4-.8 5.4.6-1.6 1.4-3.8 1.6-5.4.8-1.6.8-3.8.6-5.4-.8z" fill="#6a4a2c"/>' +
      '<path d="M29 39.4c2 1 4 1 6 0" stroke="#a0604c" stroke-width="1.1" fill="none" stroke-linecap="round"/>',
    goldenboy: (c1, c2, J) =>
      '<circle cx="32" cy="30" r="26" fill="#ffd56a" opacity=".22"/>' +
      '<g stroke="#ffe28a" stroke-width="1.2" stroke-linecap="round" opacity=".8"><path d="M8 14l3 3M56 14l-3 3M6 34h4M58 34h-4"/></g>' + J +
      '<path d="M16 54h7v7h-7z" fill="' + c2 + '" opacity=".9"/><path d="M21.6 56.4c-.8-.8-1.6-1-2.4-1-1.4 0-2.2 1-2.2 2.1s.8 2.1 2.2 2.1c.8 0 1.6-.2 2.4-1" stroke="' + c1 + '" stroke-width="1.2" fill="none"/>' +
      '<path d="M27 37h10v10c-1.6 1.6-3.4 2.4-5 2.4s-3.4-.8-5-2.4z" fill="#e2b496"/>' +
      '<ellipse cx="32" cy="30" rx="10" ry="11" fill="#f3cfb2"/>' +
      '<path d="M21.6 27c-1-8 4-14 11-14 6 0 11 4 10.6 12-2-3.6-5-5.2-8.4-5.2 1.4 1.4 1.6 2.6 1.2 3.8-3-2.6-7.4-3.6-11.2-2.4-1.4.6-2.4 2.6-3.2 5.8z" fill="#f2c200"/>' +
      '<path d="M27 15.4c3-1.6 7-1.8 10-.4" stroke="#ffe680" stroke-width="1.2" fill="none" stroke-linecap="round"/>' +
      '<path d="M25.4 27.2l4-1M38.6 27.2l-4-1" stroke="#b8901a" stroke-width="1.3" stroke-linecap="round"/>' +
      '<circle cx="27.6" cy="30" r="1.3" fill="#1d3a66"/><circle cx="36.4" cy="30" r="1.3" fill="#1d3a66"/>' +
      '<circle cx="28" cy="29.6" r=".4" fill="#fff"/><circle cx="36.8" cy="29.6" r=".4" fill="#fff"/>' +
      '<path d="M27.6 36.4c2 1.8 6 1.8 8.8-.6" stroke="#9a5a4a" stroke-width="1.3" fill="none" stroke-linecap="round"/>' +
      '<path d="M45 11l1 2.4 2.4 1-2.4 1-1 2.4-1-2.4-2.4-1 2.4-1z" fill="#fff6c8"/>'
  };
  function mythPortrait(p, team, size, ring) {
    const s = size || 56, c1 = team.c1, c2 = team.c2, c3 = team.c3 || '#111';
    const J = '<path d="M5 66C7 51 18 45.5 32 45.5S57 51 59 66z" fill="' + c1 + '"/>' +
      '<path d="M5 66C7 51 18 45.5 32 45.5S57 51 59 66" fill="none" stroke="' + c3 + '" stroke-width="1.2" opacity=".5"/>' +
      '<path d="M22.5 47 32 55l9.5-8" fill="none" stroke="' + c2 + '" stroke-width="3.2" stroke-linejoin="round"/>';
    return '<svg class="pt" viewBox="0 0 64 64" width="' + s + '" height="' + s + '" aria-hidden="true">' +
      '<circle cx="32" cy="32" r="31" fill="' + (ring || '#3a4a60') + '" opacity=".22"/><circle cx="32" cy="32" r="31" fill="url(#ptg)"/>' +
      '<g clip-path="url(#ptc)">' + MYTH_ART[p.myth](c1, c2, J) + '</g>' +
      '<circle cx="32" cy="32" r="30.6" fill="none" stroke="' + (ring || 'rgba(255,255,255,.2)') + '" stroke-width="2.6"/></svg>';
  }
  // beard, brows, eyes, nose and mouth (skaters show them under the visor, goalies behind the cage)
  function faceFeatures(p, lk, hair, hairD, sk2, rx) {
    let h = '';
    const jaw = 'M' + (32 - rx + 0.8) + ' 31.5c0 9 5 14.4 11.2 14.4S' + (32 + rx - 0.8) + ' 40.5 ' + (32 + rx - 0.8) + ' 31.5';
    if (lk.beard === 'stubble') h += '<path d="' + jaw + 'c-1.6 4.6-5.6 7.4-11.2 7.4s-9.6-2.8-11.2-7.4z" fill="' + hair + '" opacity=".28"/>';
    if (lk.beard === 'full') h += '<path d="' + jaw + 'c-1.8 4-5.4 6.2-11.2 6.2s-9.4-2.2-11.2-6.2z" fill="' + hair + '"/>';
    if (lk.beard === 'playoff') h += '<path d="M' + (32 - rx) + ' 30c-1 11 4 19 12 19s13-8 12-19c-2 5-6 7.6-12 7.6S' + (32 - rx + 2) + ' 35 ' + (32 - rx) + ' 30z" fill="' + hair + '"/>';
    if (lk.beard === 'goatee') h += '<path d="M29.2 43.2c.6 2.4 1.5 3.6 2.8 3.6s2.2-1.2 2.8-3.6c-.9.5-1.8.7-2.8.7s-1.9-.2-2.8-.7z" fill="' + hair + '"/>';
    // features (finer brows and a touch of lash for women)
    const fem = p.g === 'f';
    h += '<path d="M24.6 27.6l4.6-.9M39.4 27.6l-4.6-.9" stroke="' + hairD + '" stroke-width="' + (fem ? 1.2 : 1.8) + '" stroke-linecap="round"/>' +
      (fem ? '<path d="M25.4 30.4l-1-.7M38.6 30.4l1-.7" stroke="#1b1b1b" stroke-width=".7" stroke-linecap="round"/>' : '') +
      '<circle cx="27.2" cy="31.2" r="1.5" fill="#1b1b1b"/><circle cx="36.8" cy="31.2" r="1.5" fill="#1b1b1b"/>' +
      '<circle cx="27.7" cy="30.7" r=".45" fill="#fff" opacity=".8"/><circle cx="37.3" cy="30.7" r=".45" fill="#fff" opacity=".8"/>' +
      '<path d="M32 32.2l-1.5 5h2.8" fill="none" stroke="' + sk2 + '" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>';
    if (lk.beard === 'mustache' || lk.beard === 'full' || lk.beard === 'playoff' || lk.beard === 'goatee') h += '<path d="M27.6 39.6c1.6-1.4 3-1.6 4.4-.8 1.4-.8 2.8-.6 4.4.8-1.6.4-3 .3-4.4-.3-1.4.6-2.8.7-4.4.3z" fill="' + hairD + '"/>';
    h += '<path d="M29 41.4q3 1.8 6 0" fill="none" stroke="' + (fem ? '#a8464e' : '#6d3b30') + '" stroke-width="' + (fem ? 1.5 : 1.3) + '" stroke-linecap="round"/>';
    return h;
  }
  function portrait(p, team, size, ring) {
    if (p.myth && MYTH_ART[p.myth]) return mythPortrait(p, team, size, ring);
    const s = size || 56, lk = lookOf(p);
    const skin = lk.skinHex || SKIN[lk.skin] || SKIN[1], hair = lk.hairHex || HAIR[lk.hc] || HAIR[1];   // Mythicals override colours
    const sk2 = shade(skin, 0.84), hairD = shade(hair, 0.75);
    const c1 = team.c1, c2 = team.c2, c3 = team.c3 || '#111';
    const bg = ring || '#3a4a60';
    let h = '<svg class="pt" viewBox="0 0 64 64" width="' + s + '" height="' + s + '" aria-hidden="true">' +
      '<circle cx="32" cy="32" r="31" fill="' + bg + '" opacity=".22"/>' +
      '<circle cx="32" cy="32" r="31" fill="url(#ptg)"/>' +
      '<g clip-path="url(#ptc)">';
    // hair that shows behind the head (drawn first)
    if (p.pos !== 'G') {
      if (lk.hair === 'flow') h += '<path d="M17 30c-2 6-1 11 3 14 2-3 3-6 3-9zM47 30c2 6 1 11-3 14-2-3-3-6-3-9z" fill="' + hair + '"/>';
      if (lk.hair === 'mullet') h += '<path d="M17.4 29c-1.4 7-.6 13 2.6 18.5l4.6-1.5c-1.6-4.6-2-9.8-1.6-15zM46.6 29c1.4 7 .6 13-2.6 18.5l-4.6-1.5c1.6-4.6 2-9.8 1.6-15z" fill="' + hair + '"/>';
      if (lk.hair === 'long') h += '<path d="M17 28c-3 9-2 17 4 21h22c6-4 7-12 4-21z" fill="' + hair + '"/>';
      if (lk.hair === 'curly') h += '<g fill="' + hair + '"><circle cx="18.5" cy="34" r="3"/><circle cx="20" cy="39" r="3"/><circle cx="45.5" cy="34" r="3"/><circle cx="44" cy="39" r="3"/></g>';
      if (lk.hair === 'ponytail') h += '<path d="M43.5 27c5.5 1.6 8.6 7 7.6 13.6-.6 4-2.6 7-5.4 8.6 1.2-4.2 1-8.4-.8-12.2-1-2-2.4-3.6-4-4.6z" fill="' + hair + '"/><path d="M45.6 31.6c2.4 2.4 3.4 6 2.8 10" stroke="' + shade(hair, 0.75) + '" stroke-width=".8" fill="none"/>';
      if (lk.hair === 'braid') h += '<g fill="' + hair + '" stroke="' + shade(hair, 0.72) + '" stroke-width=".6">' + [[44.6, 33.4], [45.6, 37.6], [46, 41.8], [45.8, 46], [45.2, 50]].map(([x, y]) => '<ellipse cx="' + x + '" cy="' + y + '" rx="2.6" ry="2.4"/>').join('') + '</g>';
      if (lk.hair === 'bun') h += '<circle cx="44.6" cy="35.4" r="3.8" fill="' + hair + '"/><path d="M42 33.6c1.6-.8 3.6-.8 5 .4" stroke="' + shade(hair, 0.72) + '" stroke-width=".8" fill="none"/>';
    }
    // shoulders, collar, neck
    h += '<path d="M5 66C7 51 18 45.5 32 45.5S57 51 59 66z" fill="' + c1 + '"/>' +
      '<path d="M5 66C7 51 18 45.5 32 45.5S57 51 59 66" fill="none" stroke="' + c3 + '" stroke-width="1.2" opacity=".5"/>' +
      '<path d="M22.5 47 32 55l9.5-8" fill="none" stroke="' + c2 + '" stroke-width="3.2" stroke-linejoin="round"/>' +
      '<path d="M26.5 38h11v10.5c-1.6 1.6-3.4 2.4-5.5 2.4s-3.9-.8-5.5-2.4z" fill="' + sk2 + '"/>';

    if (p.pos === 'G') {
      const M = { team: [c1, c2, '#0d1218'], white: ['#f2f5f8', c1, '#0d1218'], black: ['#161b22', c1, '#0d1218'], chrome: ['#c8d1db', c1, '#0d1218'], gold: ['#d9ae3f', c3, '#0d1218'] }[lk.mask] || [c1, c2, '#0d1218'];
      const base = M[0], paint = M[1];
      // a modern combo mask, from the front: clear throat guard hanging from the chin cup, a wide dome with round vents,
      // a trim band round the opening, the goalie's own face plainly visible, and a cat-eye cage standing off it
      // (big open holes over the eyes, a centre bar, bars across the lower face)
      h += '<path d="M25.4 46.6C28.4 49.2 35.6 49.2 38.6 46.6L37.8 57.4C35.6 59.4 28.4 59.4 26.2 57.4Z" fill="rgba(225,238,250,.42)" stroke="rgba(255,255,255,.85)" stroke-width=".9"/>' +
        '<path d="M28.4 53.4h7.2" stroke="rgba(255,255,255,.45)" stroke-width=".7"/>' +
        '<path d="' + GM_SHELL + '" fill="' + base + '"/>' +
        '<path d="' + GM_TRIM + '" fill="' + paint + '"/>' +
        '<path d="' + GM_SHELL + '" fill="url(#gmsh)"/>' +
        '<g fill="rgba(0,0,0,.55)"><circle cx="27.2" cy="10.8" r="1.1"/><circle cx="36.8" cy="10.8" r="1.1"/><circle cx="22.4" cy="14.6" r="1.25"/><circle cx="41.6" cy="14.6" r="1.25"/>' +
        '<circle cx="17.7" cy="28.6" r="1"/><circle cx="46.3" cy="28.6" r="1"/><circle cx="29.8" cy="47.8" r=".6"/><circle cx="32" cy="48.3" r=".6"/><circle cx="34.2" cy="47.8" r=".6"/></g>' +
        // the face behind the cage, in the mask's shade
        '<path d="' + GM_OPEN + '" fill="' + skin + '"/>' +
        '<g clip-path="url(#gmo)"><g transform="translate(0 -4.6)">' + faceFeatures(p, lk, hair, hairD, sk2, 12.6) + '</g>' +
        '<path d="' + GM_OPEN + '" fill="url(#gmf)"/><path d="M18 18h28v4.4C38 21.2 26 21.2 18 22.4z" fill="rgba(0,0,0,.38)"/></g>' +
        // the cage: a dark underlay so the wire reads on any skin or mask colour, then the wire
        ['rgba(0,0,0,.5)', '#eef2f6'].map((c, i) => '<path d="' + GM_OPEN + 'M32 19.6V43.8M20.6 28.2C24.4 29 28.4 30.4 32 32.6C35.6 30.4 39.6 29 43.4 28.2M21.6 34.6C25 36.4 28.6 37.2 32 37.2S39 36.4 42.4 34.6M24.2 39.4C26.8 40.6 29.4 41.2 32 41.2S37.2 40.6 39.8 39.4M27.2 30.6V42.2M36.8 30.6V42.2" fill="none" stroke="' + c + '" stroke-width="' + (i ? 0.9 : 1.7) + '" stroke-linecap="round" stroke-linejoin="round"/>').join('') +
        '<path d="M21.2 21.6C24.6 20.6 28.2 20.2 32 20.2" stroke="rgba(255,255,255,.7)" stroke-width=".5" fill="none"/>' +
        '<g fill="#2b323b" stroke="rgba(255,255,255,.45)" stroke-width=".4"><rect x="18.9" y="21.6" width="2" height="2.4" rx=".5"/><rect x="43.1" y="21.6" width="2" height="2.4" rx=".5"/><rect x="20.4" y="35.4" width="2" height="2" rx=".5"/><rect x="41.6" y="35.4" width="2" height="2" rx=".5"/></g>' +
        '<path d="' + GM_SHELL + '" fill="none" stroke="rgba(0,0,0,.4)" stroke-width="1"/>' +
        '<path d="M20.4 15.4C21.8 12 24.8 9.6 28.4 8.6" stroke="rgba(255,255,255,.5)" stroke-width="1.4" fill="none" stroke-linecap="round"/>';
    } else {
      const rx = 12.6, ry = 14.6;
      // ears, face
      h += '<ellipse cx="' + (32 - rx) + '" cy="32.5" rx="2.4" ry="3.6" fill="' + sk2 + '"/>' +
        '<ellipse cx="' + (32 + rx) + '" cy="32.5" rx="2.4" ry="3.6" fill="' + sk2 + '"/>' +
        '<ellipse cx="32" cy="31.5" rx="' + rx + '" ry="' + ry + '" fill="' + skin + '"/>';
      h += faceFeatures(p, lk, hair, hairD, sk2, rx);
      // sideburns and hair poking out under the helmet
      const sb = lk.hair === 'buzz' ? 1.2 : 2.2;
      h += '<path d="M' + (32 - rx + 0.2) + ' 26.5v' + (lk.hair === 'buzz' ? 4 : 6.5) + 'M' + (32 + rx - 0.2) + ' 26.5v' + (lk.hair === 'buzz' ? 4 : 6.5) + '" stroke="' + hair + '" stroke-width="' + sb + '"/>';
      if (lk.hair === 'curly') h += '<g fill="' + hair + '"><circle cx="21" cy="25.6" r="2.2"/><circle cx="43" cy="25.6" r="2.2"/></g>';
      if (lk.hair === 'flow' || lk.hair === 'long' || lk.hair === 'ponytail' || lk.hair === 'braid' || lk.hair === 'bun') h += '<path d="M19.4 25.4c-1 2-1.2 4-.6 6.2M44.6 25.4c1 2 1.2 4 .6 6.2" stroke="' + hair + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
      // one helmet for every skater: team shell, ear guards, centre ridge, clear visor
      h += '<path d="M16.6 29.5C16 14.5 22.5 9 32 9s16 5.5 15.4 20.5l-2.9 1-1.2-5.6C38.8 21.4 25.2 21.4 20.7 24.9l-1.2 5.6z" fill="' + c1 + '"/>' +
        '<path d="M16.8 27.5l-.4 6.8c0 1.4 1 2.4 2.4 2.4h1.6l.4-7.6zM47.2 27.5l.4 6.8c0 1.4-1 2.4-2.4 2.4h-1.6l-.4-7.6z" fill="' + c1 + '"/>' +
        '<path d="M30.3 9.2h3.4v11.6h-3.4z" fill="' + c2 + '" opacity=".9"/>' +
        '<path d="M16.6 29.5C16 14.5 22.5 9 32 9s16 5.5 15.4 20.5" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1"/>' +
        '<path d="M21.5 13.6c2.4-2 5.2-3 8-3.2" stroke="rgba(255,255,255,.4)" stroke-width="1.4" fill="none" stroke-linecap="round"/>' +
        '<path d="M19.6 25.6c4-2.2 8.2-3 12.4-3s8.4.8 12.4 3l-.3 5.6c-3.8 1.6-7.8 2.2-12.1 2.2s-8.3-.6-12.1-2.2z" fill="rgba(170,215,255,.28)" stroke="rgba(255,255,255,.55)" stroke-width=".8"/>' +
        '<path d="M22 26.4c3-1.2 6-1.8 9-1.9" stroke="rgba(255,255,255,.6)" stroke-width=".9" fill="none" stroke-linecap="round"/>';
    }
    h += '</g><circle cx="32" cy="32" r="30.6" fill="none" stroke="' + (ring || 'rgba(255,255,255,.2)') + '" stroke-width="2.6"/></svg>';
    return h;
  }
  // shared defs for every portrait on the page (gmo: the goalie mask's face opening, gmsh: shading round the shell,
  // gmf: the shadow the mask throws round the edge of the face)
  function defs() {
    return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' +
      '<clipPath id="ptc"><circle cx="32" cy="32" r="30"/></clipPath>' +
      '<clipPath id="gmo"><path d="' + GM_OPEN + '"/></clipPath>' +
      '<radialGradient id="gmsh" cx=".5" cy=".4" r=".62"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>' +
      '<radialGradient id="gmf" cx=".5" cy=".42" r=".6"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient>' +
      '<radialGradient id="ptg" cx=".5" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></radialGradient>' +
      '</defs></svg>';
  }

  // ---------------------------------------------------------------- AI team badges
  // 32 clearly different team colours (enough for a full Elite league without a repeat)
  const BADGE = ['#c0392b', '#1f6feb', '#16a34a', '#7c3aed', '#ea580c', '#0e7490', '#8b1a1a', '#ca8a04', '#be185d', '#334155', '#0f766e', '#4338ca', '#65a30d', '#0369a1', '#9333ea', '#b45309', '#15803d', '#e11d48', '#475569', '#0891b2', '#a16207', '#6d28d9', '#c2410c', '#047857', '#1e3a8a', '#9f1239', '#3f6212', '#7e22ce', '#0c4a6e', '#78350f', '#db2777', '#166534'];
  const BADGE_FG = ['#ffffff', '#ffd23f', '#111827', '#e5e7eb'];
  // the state module hands over a unique crest and colour per league team each season
  let badgeMap = {};
  function setBadges(m) { badgeMap = m || {}; }
  function teamColor(name) { return badgeMap[name] ? badgeMap[name].color : BADGE[hash(name) % BADGE.length]; }
  function teamBadge(name, size) {
    const s = size || 22, hsh = hash(name);
    const crest = badgeMap[name] ? badgeMap[name].crest : D.CRESTS[(hsh >> 4) % D.CRESTS.length];
    return '<span class="tb" style="width:' + s + 'px;height:' + s + 'px;background:' + teamColor(name) + '">' + crestSVG(crest, (badgeMap[name] && badgeMap[name].fg) || '#fff', Math.round(s * 0.62), teamColor(name)) + '</span>';
  }

  function rarityColor(k) { return D.RARITY[D.RIDX[k]].color; }
  function gearColor(g) { return g.hof ? D.GOLD : rarityColor(g.rarity); }

  // ---------------------------------------------------------------- flags (30x20, simplified)
  const h3 = (a, b, c) => '<rect width="30" height="20" fill="' + a + '"/><rect y="6.67" width="30" height="6.67" fill="' + b + '"/><rect y="13.33" width="30" height="6.67" fill="' + c + '"/>';
  const v3 = (a, b, c) => '<rect width="30" height="20" fill="' + b + '"/><rect width="10" height="20" fill="' + a + '"/><rect x="20" width="10" height="20" fill="' + c + '"/>';
  const h2 = (a, b) => '<rect width="30" height="20" fill="' + a + '"/><rect y="10" width="30" height="10" fill="' + b + '"/>';
  const nordic = (bg, cr, inner) => '<rect width="30" height="20" fill="' + bg + '"/><rect x="8" width="6" height="20" fill="' + cr + '"/><rect y="7" width="30" height="6" fill="' + cr + '"/>' +
    (inner ? '<rect x="9.5" width="3" height="20" fill="' + inner + '"/><rect y="8.5" width="30" height="3" fill="' + inner + '"/>' : '');
  const star = (cx, cy, r, f) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r; d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(2) + ' ' + (cy + rr * Math.sin(a)).toFixed(2); } return '<path d="' + d + 'Z" fill="' + f + '"/>'; };
  const union = '<rect width="15" height="10" fill="#012169"/><path d="M0 0l15 10M15 0L0 10" stroke="#fff" stroke-width="2"/><path d="M0 0l15 10M15 0L0 10" stroke="#c8102e" stroke-width=".8"/><path d="M7.5 0v10M0 5h15" stroke="#fff" stroke-width="3"/><path d="M7.5 0v10M0 5h15" stroke="#c8102e" stroke-width="1.6"/>';
  const FLAGS = {
    CA: '<rect width="30" height="20" fill="#fff"/><rect width="7.5" height="20" fill="#d52b1e"/><rect x="22.5" width="7.5" height="20" fill="#d52b1e"/><path d="M15 4l1 2.2 1.6-.6-.5 3 1.9-1.6.3 1.3 1.8-.4-.6 1.9.9.5-3 2.3.4 1.3-2.6-.4.1 2.6h-.6l.1-2.6-2.6.4.4-1.3-3-2.3.9-.5-.6-1.9 1.8.4.3-1.3 1.9 1.6-.5-3 1.6.6z" fill="#d52b1e"/>',
    US: '<rect width="30" height="20" fill="#fff"/>' + [0, 2, 4, 6, 8, 10, 12].map(i => '<rect y="' + (i * 20 / 13) + '" width="30" height="' + (20 / 13) + '" fill="#b22234"/>').join('') + '<rect width="12" height="10.77" fill="#3c3b6e"/>' + [2, 5, 8].map(y => [2, 5, 8, 11 - 1].map(x => '<circle cx="' + x + '" cy="' + y + '" r=".6" fill="#fff"/>').join('')).join(''),
    SE: nordic('#006aa7', '#fecc00'), FI: nordic('#fff', '#003580'), DK: nordic('#c8102e', '#fff'), NO: nordic('#ba0c2f', '#fff', '#00205b'), IS: nordic('#02529c', '#fff', '#dc1e35'),
    RU: h3('#fff', '#0039a6', '#d52b1e'), SK: h3('#fff', '#0b4ea2', '#ee1c25'), SI: h3('#fff', '#005da4', '#ed1c24'), DE: h3('#000', '#dd0000', '#ffce00'),
    AT: h3('#ed2939', '#fff', '#ed2939'), LT: h3('#fdb913', '#006a44', '#c1272d'), NL: h3('#ae1c28', '#fff', '#21468b'), HR: h3('#ff0000', '#fff', '#171796'),
    EE: h3('#0072ce', '#000', '#fff'), HU: h3('#ce2939', '#fff', '#477050'), RS: h3('#c6363c', '#0c4076', '#fff'),
    FR: v3('#0055a4', '#fff', '#ef4135'), IT: v3('#009246', '#fff', '#ce2b37'), RO: v3('#002b7f', '#fcd116', '#ce1126'), BE: v3('#000', '#fdda24', '#ef3340'),
    IE: v3('#169b62', '#fff', '#ff883e'), MX: v3('#006847', '#fff', '#ce1126') + '<circle cx="15" cy="10" r="2" fill="#8c6a3f"/>',
    UA: h2('#0057b7', '#ffd700'), PL: h2('#fff', '#dc143c'),
    CZ: '<rect width="30" height="20" fill="#fff"/><rect y="10" width="30" height="10" fill="#d7141a"/><path d="M0 0l15 10L0 20z" fill="#11457e"/>',
    CH: '<rect width="30" height="20" fill="#d52b1e"/><rect x="13" y="4" width="4" height="12" fill="#fff"/><rect x="9" y="8" width="12" height="4" fill="#fff"/>',
    LV: '<rect width="30" height="20" fill="#9e3039"/><rect y="8" width="30" height="4" fill="#fff"/>',
    BY: '<rect width="30" height="20" fill="#cf101a"/><rect y="13.3" width="30" height="6.7" fill="#007d2c"/><rect width="3" height="20" fill="#fff"/>',
    KZ: '<rect width="30" height="20" fill="#00afca"/><circle cx="15" cy="9" r="3.4" fill="#fec50c"/><path d="M10 14q5 3 10 0" stroke="#fec50c" stroke-width="1" fill="none"/>',
    JP: '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="5.6" fill="#bc002d"/>',
    KR: '<rect width="30" height="20" fill="#fff"/><path d="M11 10a4 4 0 0 1 8 0z" fill="#cd2e3a"/><path d="M11 10a4 4 0 0 0 8 0z" fill="#0047a0"/><path d="M5 5l3 2M22 13l3 2M22 7l3-2M5 15l3-2" stroke="#000" stroke-width="1"/>',
    CN: '<rect width="30" height="20" fill="#ee1c25"/>' + star(6, 6, 3.2, '#ffff00') + star(11, 2.5, 1, '#ffff00') + star(13, 5, 1, '#ffff00') + star(13, 8, 1, '#ffff00') + star(11, 10.5, 1, '#ffff00'),
    GB: '<rect width="30" height="20" fill="#012169"/><path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0l30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.4"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6"/><path d="M15 0v20M0 10h30" stroke="#c8102e" stroke-width="3.4"/>',
    AU: '<rect width="30" height="20" fill="#012169"/>' + union + star(7.5, 15, 2.2, '#fff') + star(23, 5, 1.2, '#fff') + star(25, 10, 1.2, '#fff') + star(22, 15, 1.2, '#fff') + star(19, 9, 1, '#fff'),
    NZ: '<rect width="30" height="20" fill="#012169"/>' + union + star(23, 5, 1.3, '#cc142b') + star(25.5, 9, 1.3, '#cc142b') + star(21, 10, 1.1, '#cc142b') + star(23, 15, 1.4, '#cc142b'),
    ES: '<rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/>',
    BR: '<rect width="30" height="20" fill="#009c3b"/><path d="M15 2.5 27 10 15 17.5 3 10z" fill="#ffdf00"/><circle cx="15" cy="10" r="4" fill="#002776"/>',
    ZA: '<rect width="30" height="20" fill="#fff"/><rect width="30" height="10" fill="#e03c31"/><rect y="10" width="30" height="10" fill="#001489"/><path d="M0 0l12 10L0 20" fill="#007749" stroke="#fff" stroke-width="2"/><path d="M12 10h18" stroke="#fff" stroke-width="6"/><path d="M12 10h18" stroke="#007749" stroke-width="3.6"/><path d="M0 2.5 9 10 0 17.5z" fill="#000" stroke="#ffb81c" stroke-width="1"/>',
    VA: '<rect width="30" height="20" fill="#fff"/><rect width="15" height="20" fill="#ffe000"/>',
    NP: '<rect width="30" height="20" fill="#fff"/><path d="M10 1l10 8h-6l6 10H10z" fill="#dc143c" stroke="#003893" stroke-width="1"/><circle cx="13" cy="8" r="1.2" fill="#fff"/><circle cx="13" cy="15" r="1.6" fill="#fff"/>',
    EG: '<rect width="30" height="20" fill="#fff"/><rect width="30" height="6.7" fill="#ce1126"/><rect y="13.3" width="30" height="6.7" fill="#000"/><circle cx="15" cy="10" r="1.8" fill="#c09300"/>',
    JM: '<rect width="30" height="20" fill="#009b3a"/><path d="M0 0l15 10L0 20zM30 0L15 10l15 10z" fill="#000"/><path d="M0 0l30 20M30 0L0 20" stroke="#fed100" stroke-width="3"/>',
    MN: '<rect width="30" height="20" fill="#0066b3"/><rect width="10" height="20" fill="#c4272f"/><rect x="20" width="10" height="20" fill="#c4272f"/><circle cx="5" cy="8" r="1.6" fill="#f9cf02"/><rect x="3.4" y="11" width="3.2" height="5" fill="#f9cf02"/>',
    XN: '<rect width="30" height="20" fill="#c8102e"/><rect x="13" width="4" height="20" fill="#fff"/><circle cx="15" cy="10" r="3.2" fill="#fff"/><circle cx="15" cy="10" r="1.6" fill="#1a7a3a"/>',
    AN: '<rect width="30" height="20" fill="#120a2e"/><circle cx="9" cy="7" r="1" fill="#fff"/><circle cx="21" cy="13" r=".8" fill="#fff"/><circle cx="15" cy="10" r="3" fill="#7ed957"/><ellipse cx="15" cy="10" rx="7" ry="1.4" fill="none" stroke="#7ed957" stroke-width=".8"/>',
    IL: '<rect width="30" height="20" fill="#fff"/><rect y="2" width="30" height="2.5" fill="#0038b8"/><rect y="15.5" width="30" height="2.5" fill="#0038b8"/><path d="M15 6.5l3 5.2h-6zM15 13.5l-3-5.2h6z" fill="none" stroke="#0038b8" stroke-width=".9"/>'
  };
  function flag(code, w) {
    const s = w || 18;
    return '<svg class="flg" viewBox="0 0 30 20" width="' + s + '" height="' + Math.round(s * 2 / 3) + '" aria-label="' + code + '">' + (FLAGS[code] || '<rect width="30" height="20" fill="#7d8796"/>') + '</svg>';
  }

  // coach: suit and tie in team colours, bare head
  // the head coach: suit and tie in team colours; skin, hair, facial hair and glasses are editable (coach.look)
  const COACH_HAIR = ['side', 'slick', 'buzz', 'bald'];
  const COACH_HAIR_N = { side: 'Side part', slick: 'Slicked back', buzz: 'Buzz', bald: 'Bald' };
  const COACH_FACE = ['none', 'mustache', 'goatee', 'beard'];
  const COACH_FACE_N = { none: 'Clean', mustache: 'Mustache', goatee: 'Goatee', beard: 'Beard' };
  const COACH_HAIRC = ['#1b1410', '#3a2516', '#8c5a26', '#c99b52', '#7d7d7d', '#b9b9b9', '#e8e8e8'];
  function coachLook(coach) {
    const r = rng(hash(coach.id || coach.name));
    const base = { skin: Math.floor(r() * 4), hc: r() < 0.5 ? 5 : Math.floor(r() * 3), hair: 'side', face: 'none', glasses: false };
    return Object.assign(base, coach.look || {});
  }
  function coachPortrait(coach, team, size) {
    const s = size || 56, lk = coachLook(coach);
    const skin = SKIN[lk.skin] || SKIN[0], hair = COACH_HAIRC[lk.hc] || COACH_HAIRC[0], sk2 = shade(skin, 0.82);
    let hairSvg = '';
    // a woman (the owner, or a coach set to one) wears her hair longer, down past the ears
    if (lk.hair === 'side') hairSvg = '<path d="M18.8 27c0-10 6-13.5 13.2-13.5S45.2 17 45.2 27c-2-5-6-7.5-13.2-7.5-3 0-5 .6-6.6 1.6-1.4 1.6-3.6 3.6-6.6 5.9z" fill="' + hair + '"/>';
    if (lk.hair === 'slick') hairSvg = '<path d="M18.8 28c0-11 6-14.5 13.2-14.5S45.2 17 45.2 28c-1.6-5.6-5.4-8.6-13.2-8.6S20.4 22.4 18.8 28z" fill="' + hair + '"/><path d="M23 18.5c5-2 13-2 18 0" stroke="rgba(255,255,255,.25)" stroke-width="1" fill="none"/>';
    if (lk.hair === 'buzz') hairSvg = '<path d="M19.3 26c.6-8.4 6.2-11.8 12.7-11.8S44.1 17.6 44.7 26c-2.6-3.8-6.6-5.3-12.7-5.3S21.9 22.2 19.3 26z" fill="' + hair + '" opacity=".75"/>';
    if (lk.hair === 'bald') hairSvg = '<path d="M18.9 30c0-3 .6-5 1.6-6.4l1.2 6.4zM45.1 30c0-3-.6-5-1.6-6.4l-1.2 6.4z" fill="' + hair + '"/>';
    // (drawn after the style, which would otherwise replace it)
    if (coach.g === 'f') hairSvg += '<path d="M17.6 27c-1.6 8-.8 15 2.6 19.6h4c-2.2-4.6-3-10.4-2.4-16.6zM46.4 27c1.6 8 .8 15-2.6 19.6h-4c2.2-4.6 3-10.4 2.4-16.6z" fill="' + hair + '"/>';
    let face = '';
    if (lk.face === 'mustache') face = '<path d="M27 38.6c2.2-1.6 3.6-1.6 5-.6 1.4-1 2.8-1 5 .6-1.8.6-3.4.6-5-.2-1.6.8-3.2.8-5 .2z" fill="' + hair + '"/>';
    if (lk.face === 'goatee') face = '<path d="M28.6 38.6c1.2-.8 2.3-1 3.4-.4 1.1-.6 2.2-.4 3.4.4M29.5 42.4c.6 2.8 1.6 4 2.5 4s1.9-1.2 2.5-4z" fill="' + hair + '" stroke="' + hair + '" stroke-width="1"/>';
    if (lk.face === 'beard') face = '<path d="M19.2 31c.4 9 5.4 14.6 12.8 14.6S44.4 40 44.8 31c-1.6 4.6-3.4 6.4-6 6.4-2.2 0-3.6-1-6.8-1s-4.6 1-6.8 1c-2.6 0-4.4-1.8-6-6.4z" fill="' + hair + '"/>';
    const glasses = lk.glasses ? '<g fill="rgba(200,230,255,.18)" stroke="#1b1b1b" stroke-width="1.3"><rect x="22.6" y="28.2" width="8.6" height="6" rx="2.2"/><rect x="32.8" y="28.2" width="8.6" height="6" rx="2.2"/></g><path d="M31.2 30.6h1.6" stroke="#1b1b1b" stroke-width="1.2"/>' : '';
    return '<svg class="pt" viewBox="0 0 64 64" width="' + s + '" height="' + s + '" aria-hidden="true">' +
      '<circle cx="32" cy="32" r="31" fill="#3a4a60" opacity=".35"/><g clip-path="url(#ptc)">' +
      '<path d="M6 66C8 51 19 46 32 46s24 5 26 20z" fill="#1d2633"/>' +
      '<path d="M26 46l6 9 6-9z" fill="#f2f4f7"/><path d="M30.5 48h3l-.6 12h-1.8z" fill="' + team.c1 + '"/>' +
      '<rect x="27" y="39" width="10" height="8" fill="' + sk2 + '"/>' +
      '<ellipse cx="18.8" cy="32" rx="2.6" ry="3.8" fill="' + sk2 + '"/><ellipse cx="45.2" cy="32" rx="2.6" ry="3.8" fill="' + sk2 + '"/>' +
      '<ellipse cx="32" cy="30.5" rx="13.2" ry="15" fill="' + skin + '"/>' + hairSvg +
      '<path d="M24.5 27.5l5-1M39.5 27.5l-5-1" stroke="' + hair + '" stroke-width="1.9" stroke-linecap="round"/>' +
      '<circle cx="27" cy="31" r="1.5" fill="#1b1b1b"/><circle cx="37" cy="31" r="1.5" fill="#1b1b1b"/>' +
      '<path d="M32 32l-1.6 5h3" fill="none" stroke="' + shade(skin, 0.75) + '" stroke-width="1.3" stroke-linecap="round"/>' +
      (coach.g === 'f' ? '' : face) + (lk.face === 'beard' || lk.face === 'mustache' ? '' : '<path d="M28.3 40.5' + (coach.g === 'f' ? 'q3.7 1.6 7.4 0" stroke="#a8464e" fill="none"' : 'h7.4" stroke="#6d3b30"') + ' stroke-width="1.5" stroke-linecap="round"/>') + glasses +
      '</g><circle cx="32" cy="32" r="30.6" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="2.6"/></svg>';
  }

  // the owner: one plain, friendly default look (like a stock businessman avatar), only skin and hair colour vary.
  // Broad suit shoulders, white shirt and a tie in the club colour, short side-parted hair, level brows,
  // small calm eyes and a light smile; a woman owner gets shoulder-length hair and an open collar
  function ownerPortrait(owner, team, size) {
    const s = size || 56, lk = coachLook(owner), f = owner.g === 'f';
    const skin = SKIN[lk.skin] || SKIN[0], hair = COACH_HAIRC[lk.hc] || COACH_HAIRC[0], sk2 = shade(skin, 0.84), line = shade(skin, 0.7);
    const suit = '#27323f', lapel = '#313e4e';
    const backHair = f ? '<path d="M19.2 30c-1-10.4 4.8-16.4 12.8-16.4S45.8 19.6 44.8 30c.6 6.2.4 10.6-1.2 14.6H20.4c-1.6-4-1.8-8.4-1.2-14.6z" fill="' + hair + '"/>' : '';
    const topHair = f
      ? '<path d="M20.3 29.2c.3-9 5.4-14 11.7-14 6.6 0 11.4 5 11.7 13.6-2.2-4.6-6-7.4-11.4-7.8-2.8 2.6-7.6 5-12 8.2z" fill="' + hair + '"/>'
      : '<path d="M20.4 29.6c-.9-9.8 4.4-15.6 11.8-15.6 7.8 0 12.6 5.4 11.9 14.8-.8-3.8-2.3-6.2-4.8-7.6-4.8 1.8-10.6 1.6-15-.6-2 1.8-3.4 4.6-3.9 9z" fill="' + hair + '"/>' +
        '<path d="M29.6 15.2c-1.6 1.6-2.4 3.6-2.6 5.6" stroke="' + shade(hair, 0.7) + '" stroke-width=".9" fill="none" stroke-linecap="round"/>';
    return '<svg class="pt" viewBox="0 0 64 64" width="' + s + '" height="' + s + '" aria-hidden="true">' +
      '<circle cx="32" cy="32" r="31" fill="#3a4a60" opacity=".35"/><g clip-path="url(#ptc)">' + backHair +
      // suit, shirt, lapels and tie (a woman owner: open collar, no tie)
      '<path d="M6 66C7.4 54 16.6 48.6 32 48.6S56.6 54 58 66z" fill="' + suit + '"/>' +
      '<path d="M25.2 48.9L32 59.6l6.8-10.7z" fill="#f2f4f7"/>' +
      '<path d="M25.2 48.9L32 59.6 28 66h-7.4zM38.8 48.9L32 59.6 36 66h7.4z" fill="' + lapel + '"/>' +
      (f ? '<path d="M28.4 50.6L32 56.2l3.6-5.6" fill="none" stroke="' + sk2 + '" stroke-width="2.2"/>'
        : '<path d="M30.7 50.4h2.6l-.5 2.3 1.6 7.6-2.4 2.8-2.4-2.8 1.6-7.6z" fill="' + team.c1 + '"/>') +
      // neck, ears, face
      '<path d="M27.6 39.5h8.8v10.2L32 52l-4.4-2.3z" fill="' + sk2 + '"/>' +
      '<ellipse cx="20.6" cy="30.8" rx="2.3" ry="3.3" fill="' + sk2 + '"/><ellipse cx="43.4" cy="30.8" rx="2.3" ry="3.3" fill="' + sk2 + '"/>' +
      '<path d="M20.4 28.6c0-8.6 5-13.4 11.6-13.4s11.6 4.8 11.6 13.4c0 9-4.6 14.6-11.6 14.6S20.4 37.6 20.4 28.6z" fill="' + skin + '"/>' + topHair +
      // level brows, small calm eyes, a simple nose and a light smile
      '<path d="M24.6 25.4q2.5-1 5 0M34.4 25.4q2.5-1 5 0" stroke="' + shade(hair, 0.9) + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="27.1" cy="29.3" rx="1.35" ry="1.55" fill="#1f2328"/><ellipse cx="36.9" cy="29.3" rx="1.35" ry="1.55" fill="#1f2328"/>' +
      '<path d="M32.2 30.4c-.3 1.6-.7 2.7-1.3 3.4.7.4 1.8.4 2.6.1" stroke="' + line + '" stroke-width="1.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M28.6 36.6q3.4 2.4 6.8 0" stroke="' + (f ? '#a8464e' : '#7a3f36') + '" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
      '</g><circle cx="32" cy="32" r="30.6" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="2.6"/></svg>';
  }

  G.ART = { BADGE_FG, hash, icon, awardIcon, gearIcon, gearColor, crestSVG, logoSVG, jerseySVG, portrait, lookOf, SKIN, HAIR, HAIR_STYLES, HAIR_N, BEARDS, BEARD_N, MASKS, MASK_N, coachPortrait, coachLook, ownerPortrait, setBadges, BADGE, COACH_HAIR, COACH_HAIR_N, COACH_FACE, COACH_FACE_N, COACH_HAIRC, defs, teamBadge, teamColor, rarityColor, flag };
})(window.BK = window.BK || {});
