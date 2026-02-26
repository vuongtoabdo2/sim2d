export const createSvgUrl = (svg: string) => `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;

// Isometric Floor Tile
export const TILE_SPRITE = createSvgUrl(`
<svg width="64" height="32" viewBox="0 0 64 32" xmlns="http://www.w3.org/2000/svg">
  <polygon points="32,0 64,16 32,32 0,16" fill="#6d8e5b" stroke="#4c663e" stroke-width="1"/>
  <!-- Optional inner grid pattern -->
  <polygon points="32,2 62,16 32,30 2,16" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
</svg>
`);

// Male Character (Pixel Art) - IDLE
export const MALE_SPRITE = createSvgUrl(`
<svg width="32" height="64" viewBox="0 0 32 64" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
  <!-- Body/Legs -->
  <rect x="10" y="44" width="4" height="12" fill="#1c4587"/>
  <rect x="18" y="44" width="4" height="12" fill="#1c4587"/>
  <!-- Torso -->
  <rect x="8" y="24" width="16" height="20" fill="#3c78d8"/>
  <rect x="4" y="24" width="4" height="14" fill="#3c78d8"/>
  <rect x="24" y="24" width="4" height="14" fill="#3c78d8"/>
  <!-- Head -->
  <rect x="10" y="8" width="12" height="16" fill="#f6b26b"/>
  <!-- Hair -->
  <rect x="8" y="4" width="16" height="6" fill="#432205"/>
  <rect x="8" y="10" width="2" height="6" fill="#432205"/>
  <rect x="22" y="10" width="2" height="6" fill="#432205"/>
  <!-- Eyes -->
  <rect x="12" y="14" width="2" height="2" fill="#000"/>
  <rect x="18" y="14" width="2" height="2" fill="#000"/>
</svg>
`);

// Male Walk 1
export const MALE_SPRITE_WALK_1 = createSvgUrl(`
<svg width="32" height="64" viewBox="0 0 32 64" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
  <!-- Body/Legs Walk 1 -->
  <rect x="10" y="44" width="4" height="12" fill="#1c4587" transform="translate(0, -4) rotate(15, 12, 44)" />
  <rect x="18" y="44" width="4" height="12" fill="#1c4587" transform="translate(0, 0) rotate(-15, 20, 44)" />
  <!-- Torso -->
  <rect x="8" y="24" width="16" height="20" fill="#3c78d8"/>
  <rect x="4" y="24" width="4" height="14" fill="#3c78d8" transform="rotate(-10, 6, 24)" />
  <rect x="24" y="24" width="4" height="14" fill="#3c78d8" transform="rotate(10, 26, 24)" />
  <!-- Head -->
  <rect x="10" y="8" width="12" height="16" fill="#f6b26b"/>
  <rect x="8" y="4" width="16" height="6" fill="#432205"/>
  <rect x="8" y="10" width="2" height="6" fill="#432205"/>
  <rect x="22" y="10" width="2" height="6" fill="#432205"/>
  <rect x="12" y="14" width="2" height="2" fill="#000"/>
  <rect x="18" y="14" width="2" height="2" fill="#000"/>
</svg>
`);

// Male Walk 2
export const MALE_SPRITE_WALK_2 = createSvgUrl(`
<svg width="32" height="64" viewBox="0 0 32 64" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
  <!-- Body/Legs Walk 2 -->
  <rect x="10" y="44" width="4" height="12" fill="#1c4587" transform="translate(0, 0) rotate(-15, 12, 44)" />
  <rect x="18" y="44" width="4" height="12" fill="#1c4587" transform="translate(0, -4) rotate(15, 20, 44)" />
  <!-- Torso -->
  <rect x="8" y="24" width="16" height="20" fill="#3c78d8"/>
  <rect x="4" y="24" width="4" height="14" fill="#3c78d8" transform="rotate(10, 6, 24)" />
  <rect x="24" y="24" width="4" height="14" fill="#3c78d8" transform="rotate(-10, 26, 24)" />
  <!-- Head -->
  <rect x="10" y="8" width="12" height="16" fill="#f6b26b"/>
  <rect x="8" y="4" width="16" height="6" fill="#432205"/>
  <rect x="8" y="10" width="2" height="6" fill="#432205"/>
  <rect x="22" y="10" width="2" height="6" fill="#432205"/>
  <rect x="12" y="14" width="2" height="2" fill="#000"/>
  <rect x="18" y="14" width="2" height="2" fill="#000"/>
</svg>
`);

// Female Character (Pixel Art) - IDLE
export const FEMALE_SPRITE = createSvgUrl(`
<svg width="32" height="64" viewBox="0 0 32 64" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
  <!-- Legs -->
  <rect x="12" y="48" width="2" height="8" fill="#e06666"/>
  <rect x="18" y="48" width="2" height="8" fill="#e06666"/>
  <!-- Dress -->
  <rect x="6" y="24" width="20" height="24" fill="#c90076"/>
  <!-- Head -->
  <rect x="10" y="8" width="12" height="16" fill="#f6b26b"/>
  <!-- Hair -->
  <rect x="6" y="4" width="20" height="8" fill="#ff9900"/>
  <rect x="6" y="12" width="4" height="16" fill="#ff9900"/>
  <rect x="22" y="12" width="4" height="16" fill="#ff9900"/>
  <!-- Eyes -->
  <rect x="12" y="14" width="2" height="2" fill="#000"/>
  <rect x="18" y="14" width="2" height="2" fill="#000"/>
</svg>
`);

// Female Walk 1
export const FEMALE_SPRITE_WALK_1 = createSvgUrl(`
<svg width="32" height="64" viewBox="0 0 32 64" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
  <!-- Legs -->
  <rect x="12" y="48" width="2" height="8" fill="#e06666" transform="translate(0, -2) rotate(10, 13, 48)" />
  <rect x="18" y="48" width="2" height="8" fill="#e06666" transform="translate(0, 0) rotate(-10, 19, 48)" />
  <!-- Dress -->
  <rect x="6" y="24" width="20" height="24" fill="#c90076"/>
  <!-- Head -->
  <rect x="10" y="8" width="12" height="16" fill="#f6b26b"/>
  <!-- Hair -->
  <rect x="6" y="4" width="20" height="8" fill="#ff9900"/>
  <rect x="6" y="12" width="4" height="16" fill="#ff9900"/>
  <rect x="22" y="12" width="4" height="16" fill="#ff9900"/>
  <!-- Eyes -->
  <rect x="12" y="14" width="2" height="2" fill="#000"/>
  <rect x="18" y="14" width="2" height="2" fill="#000"/>
</svg>
`);

// Female Walk 2
export const FEMALE_SPRITE_WALK_2 = createSvgUrl(`
<svg width="32" height="64" viewBox="0 0 32 64" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
  <!-- Legs -->
  <rect x="12" y="48" width="2" height="8" fill="#e06666" transform="translate(0, 0) rotate(-10, 13, 48)" />
  <rect x="18" y="48" width="2" height="8" fill="#e06666" transform="translate(0, -2) rotate(10, 19, 48)" />
  <!-- Dress -->
  <rect x="6" y="24" width="20" height="24" fill="#c90076"/>
  <!-- Head -->
  <rect x="10" y="8" width="12" height="16" fill="#f6b26b"/>
  <!-- Hair -->
  <rect x="6" y="4" width="20" height="8" fill="#ff9900"/>
  <rect x="6" y="12" width="4" height="16" fill="#ff9900"/>
  <rect x="22" y="12" width="4" height="16" fill="#ff9900"/>
  <!-- Eyes -->
  <rect x="12" y="14" width="2" height="2" fill="#000"/>
  <rect x="18" y="14" width="2" height="2" fill="#000"/>
</svg>
`);

// Isometric Table (2x1 grid size equivalent -> roughly 128x32 logic, but we can just draw it relative)
export const TABLE_SPRITE = createSvgUrl(`
<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
  <polygon points="32,20 60,34 32,48 4,34" fill="#8b5a2b" stroke="#5c3a21" stroke-width="2"/>
  <rect x="14" y="40" width="4" height="20" fill="#5c3a21"/>
  <rect x="46" y="40" width="4" height="20" fill="#5c3a21"/>
  <rect x="30" y="48" width="4" height="14" fill="#5c3a21"/>
  <rect x="30" y="24" width="4" height="10" fill="#3a2415"/>
</svg>
`);

export const CHAIR_SPRITE = createSvgUrl(`
<svg width="32" height="48" viewBox="0 0 32 48" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
  <polygon points="16,20 28,26 16,32 4,26" fill="#cd853f" stroke="#8b4513" stroke-width="2"/>
  <rect x="8" y="8" width="16" height="14" fill="#a0522d"/>
  <rect x="8" y="30" width="2" height="14" fill="#5c3a21"/>
  <rect x="22" y="30" width="2" height="14" fill="#5c3a21"/>
  <rect x="15" y="32" width="2" height="10" fill="#5c3a21"/>
</svg>
`);

export const FRIDGE_SPRITE = createSvgUrl(`
<svg width="48" height="80" viewBox="0 0 48 80" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
  <path d="M 24 8 L 40 16 L 40 70 L 24 78 L 8 70 L 8 16 Z" fill="#e0e0e0" stroke="#9e9e9e" stroke-width="2"/>
  <path d="M 24 8 L 40 16 L 24 24 L 8 16 Z" fill="#eeeeee" stroke="#9e9e9e"/>
  <line x1="8" y1="40" x2="24" y2="48" stroke="#9e9e9e" stroke-width="2"/>
  <line x1="24" y1="48" x2="40" y2="40" stroke="#9e9e9e" stroke-width="2"/>
</svg>
`);

export const STOVE_SPRITE = createSvgUrl(`
<svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
  <path d="M 24 16 L 40 24 L 40 40 L 24 48 L 8 40 L 8 24 Z" fill="#616161" stroke="#424242" stroke-width="2"/>
  <path d="M 24 16 L 40 24 L 24 32 L 8 24 Z" fill="#757575" stroke="#424242"/>
  <circle cx="16" cy="24" r="3" fill="#ff5252"/>
  <circle cx="24" cy="20" r="3" fill="#ff5252"/>
  <circle cx="32" cy="24" r="3" fill="#ff5252"/>
  <circle cx="24" cy="28" r="3" fill="#ff5252"/>
</svg>
`);

export const TV_SPRITE = createSvgUrl(`
<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
  <!-- TV Stand -->
  <polygon points="32,44 48,52 32,60 16,52" fill="#8b5a2b" stroke="#5c3a21" stroke-width="2"/>
  <!-- TV Screen Block -->
  <path d="M 32 16 L 56 28 L 56 48 L 32 60 L 8 48 L 8 28 Z" fill="#212121" stroke="#000000" stroke-width="2"/>
  <!-- Screen top surface -->
  <path d="M 32 16 L 56 28 L 32 36 L 8 28 Z" fill="#424242"/>
  <!-- Display Area -->
  <path d="M 32 38 L 52 28 L 52 44 L 32 54 L 12 44 L 12 28 Z" fill="#29b6f6"/>
</svg>
`);

export const BED_SPRITE = createSvgUrl(`
<svg width="96" height="64" viewBox="0 0 96 64" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
  <!-- Frame Bottom -->
  <polygon points="48,24 88,44 48,64 8,44" fill="#a0522d" stroke="#5c3a21" stroke-width="2"/>
  <!-- Mattress -->
  <polygon points="48,16 88,36 48,56 8,36" fill="#ffffff" stroke="#e0e0e0" stroke-width="2"/>
  <!-- Blanket -->
  <polygon points="48,30 88,50 48,70 8,50" fill="#5c6bc0" stroke="#3f51b5" stroke-width="2" transform="translate(0, -10)" />
  <!-- Pillows -->
  <polygon points="20,30 32,36 24,40 12,34" fill="#ffffff" stroke="#e0e0e0" stroke-width="1"/>
  <polygon points="32,24 44,30 36,34 24,28" fill="#ffffff" stroke="#e0e0e0" stroke-width="1"/>
</svg>
`);

export const getSpriteForItem = (id: string): string => {
  switch (id) {
    case 'Table': return TABLE_SPRITE;
    case 'Chair': return CHAIR_SPRITE;
    case 'Fridge': return FRIDGE_SPRITE;
    case 'Stove': return STOVE_SPRITE;
    case 'TV': return TV_SPRITE;
    case 'Bed': return BED_SPRITE;
    default: return '';
  }
};
