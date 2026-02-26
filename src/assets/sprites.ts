export const TILE_SPRITE = '/assets/environment_tile_1772101192952.png';

export const MALE_SPRITE_SHEET = '/assets/male_sim_sprite_sheet_1772100904309.png';
export const FEMALE_SPRITE_SHEET = '/assets/female_sim_sprite_sheet_1772100671833.png';

export const TABLE_SPRITE = '/assets/furniture_table_1772101079283.png';
export const CHAIR_SPRITE = '/assets/furniture_chair_1772100979398.png';
export const FRIDGE_SPRITE = '/assets/furniture_fridge_1772101145037.png';
export const STOVE_SPRITE = '/assets/furniture_stove_1772101168151.png';
export const TV_SPRITE = '/assets/furniture_tv_1772101102901.png';
export const BED_SPRITE = '/assets/furniture_bed_1772101040028.png';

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
