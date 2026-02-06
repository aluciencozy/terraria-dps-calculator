import { Weapon, Armor, ArmorSet, Accessory, Buff } from '@/types';

export const WEAPONS: Weapon[] = [
  {
    id: 'terra-blade',
    name: 'Terra Blade',
    damage: 95,
    speed: 1.0,
    knockback: 6.5,
  },
  {
    id: 'zenith',
    name: 'Zenith',
    damage: 190,
    speed: 1.0,
    knockback: 6.5,
  },
  {
    id: 'copper-shortsword',
    name: 'Copper Shortsword',
    damage: 7,
    speed: 0.8,
    knockback: 2.5,
  },
];

export const ARMOR_SETS: ArmorSet[] = [
  {
    setName: 'Solar Flare',
    helmet: {
      id: 'solar-helmet',
      name: 'Solar Flare Helmet',
      defense: 14,
      setBonus: 'Increases melee damage by 22%',
    },
    chestplate: {
      id: 'solar-chestplate',
      name: 'Solar Flare Breastplate',
      defense: 28,
    },
    leggings: {
      id: 'solar-leggings',
      name: 'Solar Flare Leggings',
      defense: 20,
    },
  },
  {
    setName: 'Titanium',
    helmet: {
      id: 'titanium-helmet',
      name: 'Titanium Helmet',
      defense: 7,
      setBonus: 'Increases melee damage by 16%',
    },
    chestplate: {
      id: 'titanium-chestplate',
      name: 'Titanium Breastplate',
      defense: 14,
    },
    leggings: {
      id: 'titanium-leggings',
      name: 'Titanium Leggings',
      defense: 10,
    },
  },
];

export const ACCESSORIES: Accessory[] = [
  {
    id: 'warrior-emblem',
    name: 'Warrior Emblem',
    damageBonus: 15,
  },
  {
    id: 'mechanical-glove',
    name: 'Mechanical Glove',
    damageBonus: 12,
    attackSpeed: 12,
  },
  {
    id: 'fire-gauntlet',
    name: 'Fire Gauntlet',
    damageBonus: 10,
    attackSpeed: 12,
  },
  {
    id: 'celestial-shell',
    name: 'Celestial Shell',
    damageBonus: 10,
    critChance: 2,
    attackSpeed: 10,
    defense: 4,
  },
  {
    id: 'destroyer-emblem',
    name: 'Destroyer Emblem',
    damageBonus: 10,
    critChance: 8,
  },
];

export const BUFFS: Buff[] = [
  {
    id: 'well-fed',
    name: 'Well Fed',
    damageBonus: 5,
  },
  {
    id: 'exquisitely-stuffed',
    name: 'Exquisitely Stuffed',
    damageBonus: 10,
  },
  {
    id: 'wrath',
    name: 'Wrath',
    damageBonus: 10,
    critChance: 10,
  },
  {
    id: 'rage',
    name: 'Rage',
    critChance: 10,
  },
  {
    id: 'tipsy',
    name: 'Tipsy',
    damageBonus: 5,
    critChance: 2,
  },
  {
    id: 'battle',
    name: 'Battle',
    damageBonus: 10,
    critChance: 5,
  },
];

// Helper function to get all armor pieces as a flat array
export const getAllArmorPieces = (): Armor[] => {
  return ARMOR_SETS.flatMap(set => [
    set.helmet,
    set.chestplate,
    set.leggings,
  ]);
};
