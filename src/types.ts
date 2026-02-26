export type Gender = 'Male' | 'Female' | null;

export type ItemType = 'Table' | 'Chair' | 'Fridge' | 'Stove' | 'TV' | 'Bed';

export interface ShopItem {
  id: ItemType;
  name: string;
  price: number;
  width: number;
  height: number;
  color: string;
}

export const SHOP_ITEMS: ShopItem[] = [
  { id: 'Table', name: 'Bàn', price: 10, width: 2, height: 1, color: '#8B4513' },
  { id: 'Chair', name: 'Ghế', price: 5, width: 1, height: 1, color: '#A0522D' },
  { id: 'Fridge', name: 'Tủ lạnh', price: 50, width: 1, height: 2, color: '#E0E0E0' },
  { id: 'Stove', name: 'Bếp', price: 5, width: 1, height: 1, color: '#4F4F4F' },
  { id: 'TV', name: 'Tivi', price: 100, width: 2, height: 1, color: '#111111' },
  { id: 'Bed', name: 'Giường', price: 20, width: 2, height: 2, color: '#4682B4' },
];

export const ITEMS: Record<string, ShopItem> = SHOP_ITEMS.reduce((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {} as Record<string, ShopItem>);

export interface PlacedItem {
  id: string; // unique instance id
  type: ItemType;
  x: number;
  y: number;
}

export interface Character {
  gender: Gender;
  x: number;
  y: number; // For 3D we treat y as z logically
  isWorking: boolean;
  interactionState: 'idle' | 'sitting' | 'sleeping';
}
