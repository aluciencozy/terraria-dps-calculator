export interface Weapon {
  id: string;
  name: string;
  damage: number;
  speed: number; // Attack speed modifier
  knockback?: number;
}

export interface Armor {
  id: string;
  name: string;
  defense: number;
  setBonus?: string;
}

export interface ArmorSet {
  helmet: Armor;
  chestplate: Armor;
  leggings: Armor;
  setName: string;
}

export interface Accessory {
  id: string;
  name: string;
  damageBonus?: number; // Percentage bonus
  critChance?: number; // Percentage
  attackSpeed?: number; // Percentage bonus
  defense?: number;
}

export interface GearSlots {
  helmet: Armor | null;
  chestplate: Armor | null;
  leggings: Armor | null;
  accessory1: Accessory | null;
  accessory2: Accessory | null;
  accessory3: Accessory | null;
  accessory4: Accessory | null;
  accessory5: Accessory | null;
}

export interface Buff {
  id: string;
  name: string;
  damageBonus?: number;
  critChance?: number;
  attackSpeed?: number;
}

export interface Loadout {
  id: string;
  name: string;
  gearSlots: GearSlots;
  weapon: Weapon | null;
  numberOfEnemies: number;
  selectedBuffs: string[]; // Array of buff IDs
}

export interface DPSResult {
  defense: number;
  dps: number;
}

export interface DPSDataPoint {
  defense: number;
  [loadoutId: string]: number; // DPS value for each loadout
}
