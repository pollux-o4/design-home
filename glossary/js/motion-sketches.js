// Each miniature describes the motion, while the interactive example remains the source of behavior.
export const motionSketches = {
  squash:
    '<path d="M7 38h104"/><ellipse cx="20" cy="12" rx="6" ry="8"/><ellipse cx="58" cy="34" rx="12" ry="4"/><ellipse cx="96" cy="16" rx="6" ry="8" opacity=".5"/>',
  anticipation:
    '<rect x="14" y="13" width="16" height="18" rx="4" opacity=".35"/><path d="M40 22h-10m4-4-4 4 4 4"/><path d="M46 22h50m-6-6 6 6-6 6"/><rect x="99" y="13" width="14" height="18" rx="4"/>',
  follow:
    '<rect x="70" y="8" width="22" height="22" rx="4"/><circle cx="102" cy="34" r="5"/><path d="M10 19h50m-6-6 6 6-6 6"/><path d="M90 34h6" opacity=".4"/>',
  duration:
    '<path d="M10 9h30m-30 13h60m-60 13h96" opacity=".35"/><circle cx="40" cy="9" r="4"/><circle cx="70" cy="22" r="4"/><circle cx="106" cy="35" r="4"/>',
  sequence:
    '<rect x="10" y="13" width="26" height="18" rx="4"/><path d="M40 22h6"/><rect x="50" y="13" width="26" height="18" rx="4" opacity=".6"/><path d="M80 22h6"/><rect x="90" y="13" width="20" height="18" rx="4" opacity=".3"/>',
  path: '<path d="M10 36Q59-12 108 36" stroke-dasharray="4 4"/><circle cx="59" cy="12" r="6"/>',
  elevation:
    '<rect x="14" y="20" width="36" height="18" rx="4" opacity=".3"/><rect x="66" y="8" width="38" height="20" rx="4"/><rect x="70" y="30" width="30" height="5" rx="2.5" opacity=".2"/>',
  focal:
    '<rect x="12" y="15" width="18" height="16" rx="3" opacity=".3"/><rect x="45" y="7" width="28" height="30" rx="5"/><rect x="88" y="15" width="18" height="16" rx="3" opacity=".3"/>',
  fade: '<circle cx="18" cy="22" r="10" opacity=".2"/><circle cx="58" cy="22" r="10" opacity=".55"/><circle cx="98" cy="22" r="10"/>',
  slide:
    '<rect x="7" y="12" width="20" height="20" rx="4" opacity=".3"/><path d="M36 22h42m-7-6 7 6-7 6"/><rect x="89" y="12" width="20" height="20" rx="4"/>',
  scale:
    '<circle cx="17" cy="22" r="4"/><circle cx="55" cy="22" r="8"/><circle cx="98" cy="22" r="15"/>',
  rotate:
    '<rect x="45" y="10" width="24" height="24" rx="4"/><path d="M33 26a25 25 0 1 1 43 8m-2-7 2 7-7-1"/>',
  flip: '<rect x="14" y="8" width="26" height="28" rx="4" opacity=".4"/><path d="M51 9v26M58 11q12 11 0 22M76 10l14 4v16l-14 4z"/>',
  wipe: '<rect x="12" y="9" width="94" height="26" rx="5" opacity=".2"/><path d="M12 9h54v26H12z"/><path d="M73 22h23m-5-5 5 5-5 5"/>',
  reveal:
    '<rect x="11" y="8" width="96" height="28" rx="5" opacity=".18"/><circle cx="58" cy="22" r="13"/><circle cx="58" cy="22" r="18" fill="none" stroke="currentColor" stroke-dasharray="3 3"/>',
  blur: '<circle cx="26" cy="22" r="11"/><circle cx="88" cy="22" r="11" style="filter:blur(4px)"/>',
  bounce:
    '<path d="M7 34h104M10 8q21 0 30 25Q50 8 62 34q8-14 17 0"/><circle cx="95" cy="29" r="5"/>',
  overshoot: '<path d="M7 33h104M10 33C35 33 48 4 68 8s18 15 38 15M80 5v33"/>',
  morph:
    '<circle cx="17" cy="22" r="11"/><rect x="46" y="11" width="22" height="22" rx="8"/><rect x="87" y="11" width="22" height="22" rx="2"/>',
  fanout:
    '<circle cx="58" cy="34" r="6"/><path d="M58 34 22 9M58 34 43 7M58 34 73 7M58 34 94 9"/><circle cx="22" cy="9" r="5"/><circle cx="43" cy="7" r="5"/><circle cx="73" cy="7" r="5"/><circle cx="94" cy="9" r="5"/>',
  radial:
    '<circle cx="58" cy="22" r="7"/><circle cx="58" cy="5" r="5"/><circle cx="78" cy="12" r="5"/><circle cx="78" cy="32" r="5"/><circle cx="38" cy="32" r="5"/><circle cx="38" cy="12" r="5"/>',
  accordion:
    '<rect x="15" y="7" width="88" height="9" rx="3"/><rect x="15" y="20" width="88" height="17" rx="3" opacity=".25"/><path d="M28 26h36m-36 5h52"/>',
  ripple:
    '<circle cx="58" cy="22" r="3"/><circle cx="58" cy="22" r="10" fill="none" stroke="currentColor"/><circle cx="58" cy="22" r="19" fill="none" stroke="currentColor" opacity=".4"/>',
  pulse:
    '<circle cx="58" cy="22" r="8"/><circle cx="58" cy="22" r="15" fill="none" stroke="currentColor" opacity=".5"/><circle cx="58" cy="22" r="20" fill="none" stroke="currentColor" opacity=".2"/>',
  shake:
    '<rect x="48" y="11" width="22" height="22" rx="4"/><path d="M36 13l-8 9 8 9m46-18 8 9-8 9"/>',
  shimmer:
    '<rect x="10" y="10" width="98" height="24" rx="7" opacity=".25"/><path d="M40 32 53 12m5 20 13-20m5 20 13-20"/>',
  glow: '<circle cx="58" cy="22" r="10"/><circle cx="58" cy="22" r="16" opacity=".3"/><circle cx="58" cy="22" r="21" opacity=".12"/>',
  gooey:
    '<path d="M10 22C10 5 32 5 40 15C48 23 67 23 75 15C85 3 108 6 108 22S85 41 75 29C67 21 48 21 40 29C30 40 10 39 10 22Z"/>',
  inertia:
    '<path d="M12 22h61m-7-6 7 6-7 6M9 14h18M5 19h15M9 29h18"/><circle cx="94" cy="22" r="10"/>',
  snap: '<path d="M23 6v32M59 6v32M95 6v32M33 22h42m-6-6 6 6-6 6"/><circle cx="95" cy="22" r="6"/>',
  rubber:
    '<rect x="9" y="13" width="24" height="18" rx="9"/><rect x="43" y="16" width="43" height="12" rx="6"/><rect x="96" y="13" width="15" height="18" rx="7"/>',
  magnetic:
    '<path d="M25 9v17a13 13 0 0 0 26 0V9h-8v17a5 5 0 0 1-10 0V9zM65 22h20m-5-5 5 5-5 5"/><circle cx="99" cy="22" r="6"/>',
  easing: '<path d="M8 35h100M8 35C65 35 30 8 108 8"/>',
  stagger:
    '<rect x="9" y="5" width="24" height="12" rx="3"/><rect x="45" y="16" width="24" height="12" rx="3" opacity=".6"/><rect x="81" y="27" width="24" height="12" rx="3" opacity=".3"/>',
  spring: '<path d="M4 30C23 30 26 0 40 8S54 36 66 23 80 15 90 22 101 21 114 22"/>',
  "layout-flip":
    '<rect x="8" y="8" width="22" height="14" rx="3"/><rect x="8" y="25" width="22" height="14" rx="3" opacity=".4"/><path d="M39 22h32m-6-6 6 6-6 6"/><rect x="84" y="8" width="22" height="14" rx="3" opacity=".4"/><rect x="84" y="25" width="22" height="14" rx="3"/>',
  crossfade:
    '<rect x="9" y="8" width="38" height="28" rx="5" opacity=".3"/><rect x="37" y="8" width="38" height="28" rx="5" opacity=".6"/><rect x="65" y="8" width="38" height="28" rx="5"/>',
  shared:
    '<rect x="8" y="7" width="34" height="30" rx="4" opacity=".25"/><rect x="13" y="12" width="11" height="11" rx="2"/><path d="M46 22h24m-6-6 6 6-6 6"/><rect x="77" y="5" width="32" height="34" rx="5"/>',
  "scroll-reveal":
    '<path d="M15 6v31m-5-6 5 6 5-6"/><rect x="31" y="7" width="71" height="11" rx="3" opacity=".25"/><rect x="31" y="23" width="71" height="11" rx="3"/>',
  "scroll-progress":
    '<rect x="12" y="8" width="94" height="28" rx="4" fill="none" stroke="currentColor"/><path d="M20 16h53m-53 6h70m-70 6h38"/><rect x="13" y="33" width="51" height="3" rx="1"/>',
  parallax:
    '<path d="M14 8v28m-5-6 5 6 5-6M29 14h69M29 29h47"/><circle cx="70" cy="14" r="5"/><circle cx="50" cy="29" r="5"/>',
  tilt: '<path d="M29 12 73 6l13 25-44 7zM16 24l8-6m-8 6 8 5m79-9-8-6m8 6-8 5"/>',
  "page-slide":
    '<rect x="9" y="7" width="33" height="30" rx="4" opacity=".25"/><path d="M47 22h22m-5-5 5 5-5 5"/><rect x="76" y="7" width="33" height="30" rx="4"/>',
  "swipe-stack":
    '<rect x="37" y="9" width="33" height="27" rx="4" opacity=".3" transform="rotate(-10 53 22)"/><rect x="43" y="8" width="33" height="27" rx="4"/><path d="M80 22h27m-6-6 6 6-6 6"/>',
  "svg-draw":
    '<path d="M10 32C34 32 35 8 58 11s24 22 49 3" stroke-dasharray="5 4"/><circle cx="10" cy="32" r="3"/><circle cx="107" cy="14" r="3"/>',
  counter:
    '<text x="7" y="28" font-size="15" fill="currentColor" stroke="none">1</text><path d="M25 22h20m-5-5 5 5-5 5"/><text x="52" y="28" font-size="15" fill="currentColor" stroke="none">42</text><path d="M76 22h17m-5-5 5 5-5 5"/><text x="96" y="28" font-size="15" fill="currentColor" stroke="none">99</text>',
  "text-reveal":
    '<path d="M11 11h27m-27 10h57m-57 10h91" stroke-width="4"/><path d="M77 9h23" opacity=".3"/>',
  gradient:
    '<rect x="10" y="7" width="98" height="30" rx="8" opacity=".2"/><circle cx="38" cy="20" r="12" opacity=".35"/><circle cx="70" cy="24" r="14" opacity=".65"/>',
  orbit:
    '<ellipse cx="58" cy="22" rx="42" ry="15" fill="none" stroke="currentColor"/><circle cx="58" cy="22" r="8"/><circle cx="89" cy="12" r="5"/>',
  confetti:
    '<path d="M58 29V7M48 29 34 12M68 29l14-17M43 34 21 27M73 34l22-7"/><circle cx="58" cy="34" r="6"/><circle cx="23" cy="13" r="3"/><circle cx="91" cy="8" r="3"/>',
  "morph-action":
    '<rect x="9" y="12" width="32" height="20" rx="10" opacity=".4"/><path d="M48 22h17m-5-5 5 5-5 5"/><rect x="73" y="12" width="34" height="20" rx="10"/><path d="m83 22 4 4 9-9" stroke="white"/>',
  "morph-island":
    '<rect x="8" y="16" width="27" height="12" rx="6"/><path d="M41 22h18m-5-5 5 5-5 5"/><rect x="67" y="8" width="43" height="28" rx="14" opacity=".65"/><circle cx="83" cy="22" r="4"/>',
  typewriter:
    '<path d="M12 16h26m-26 12h48" stroke-width="3"/><path d="M66 13v18" stroke-width="2.5"/><path d="M74 28h28" opacity=".25" stroke-width="3"/>',
  "scroll-snap":
    '<rect x="8" y="10" width="24" height="24" rx="4" opacity=".28"/><rect x="44" y="7" width="30" height="30" rx="5"/><rect x="86" y="10" width="24" height="24" rx="4" opacity=".28"/><path d="M59 4v3m0 30v3"/>',
  "sticky-shrink":
    '<rect x="10" y="6" width="44" height="14" rx="3"/><path d="M10 25h44m-44 7h32" opacity=".3"/><path d="M59 22h10m-3-3 3 3-3 3"/><rect x="74" y="6" width="34" height="7" rx="2"/><path d="M74 18h34m-34 7h28m-28 7h22" opacity=".3"/>',
  "success-check":
    '<circle cx="59" cy="22" r="15" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="m50 22 6 6 12-12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  "sheet-rise":
    '<rect x="14" y="6" width="90" height="32" rx="5" opacity=".18"/><path d="M14 23a5 5 0 0 1 5-5h80a5 5 0 0 1 5 5v15H14z"/><path d="M48 23h22" stroke="white" stroke-width="2" opacity=".65"/><path d="M59 14V8m-4 4 4-4 4 4"/>',
  cursor:
    '<circle cx="30" cy="22" r="12" opacity=".2"/><circle cx="30" cy="22" r="4"/><path d="M70 12l10 22 3-9 9-3z"/>',
  hover:
    '<rect x="10" y="14" width="40" height="16" rx="8" opacity=".3"/><rect x="66" y="10" width="44" height="22" rx="11"/><path d="M92 26l6 12 2-5 5-2z" opacity=".6"/>',
  "screen-swap":
    '<rect x="8" y="8" width="40" height="28" rx="4" opacity=".3"/><path d="M54 22h12m-4-4 4 4-4 4"/><rect x="72" y="8" width="40" height="28" rx="4"/>',
  "icon-morph":
    '<path d="M12 14h22M12 22h22M12 30h22"/><path d="M48 22h14m-4-4 4 4-4 4"/><path d="M80 12l20 20M100 12 80 32"/>',
  "icon-toggle":
    '<circle cx="28" cy="22" r="11" opacity=".3"/><path d="M22 22l4 4 8-8"/><path d="M50 22h14m-4-4 4 4-4 4"/><circle cx="90" cy="22" r="11"/>',
  tap: '<circle cx="59" cy="22" r="6"/><circle cx="59" cy="22" r="13" opacity=".25"/>',
  "long-press":
    '<circle cx="40" cy="22" r="6"/><path d="M58 22a14 14 0 1 1-4-10" opacity=".5"/><path d="M76 16h30M76 28h20"/>',
  "double-tap":
    '<circle cx="44" cy="22" r="6"/><circle cx="44" cy="22" r="12" opacity=".2"/><circle cx="76" cy="22" r="6"/><circle cx="76" cy="22" r="12" opacity=".2"/>',
  swipe: '<circle cx="20" cy="22" r="6"/><path d="M32 22h66m-8-6 8 6-8 6"/>',
  "swipe-delete":
    '<rect x="8" y="12" width="70" height="20" rx="4" opacity=".3"/><rect x="82" y="12" width="28" height="20" rx="4"/><path d="M90 18l12 8M102 18l-12 8" opacity=".4"/>',
  "edge-swipe":
    '<path d="M10 6v32" opacity=".4"/><circle cx="18" cy="22" r="5"/><path d="M28 22h40m-7-6 7 6-7 6"/><rect x="78" y="8" width="32" height="28" rx="4" opacity=".5"/>',
  "drag-drop":
    '<rect x="10" y="10" width="26" height="24" rx="4"/><path d="M42 22q24-18 44 0m-7-5 7 5-8 3" opacity=".6"/><rect x="84" y="10" width="26" height="24" rx="4" opacity=".2"/>',
  "pull-refresh":
    '<rect x="30" y="20" width="58" height="18" rx="4" opacity=".3"/><path d="M59 4v10m-5-5 5 5 5-5"/><path d="M72 12a6 6 0 1 1-2-4" opacity=".6"/>',
  pinch:
    '<circle cx="34" cy="14" r="5"/><circle cx="84" cy="30" r="5"/><path d="M42 18l12 6M76 26l-12-6" opacity=".5"/><rect x="50" y="14" width="18" height="16" rx="3" opacity=".3"/>',
  "scale-in":
    '<rect x="20" y="17" width="10" height="10" rx="2" opacity=".3"/><path d="M38 22h14m-4-4 4 4-4 4"/><rect x="62" y="8" width="36" height="28" rx="5"/>',
};
