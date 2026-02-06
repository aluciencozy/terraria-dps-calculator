import { create } from 'zustand';
import { Loadout, GearSlots } from '@/types';
import { WEAPONS, ARMOR_SETS, ACCESSORIES } from '@/lib/terraria-data';

const createDefaultGearSlots = (): GearSlots => ({
  helmet: null,
  chestplate: null,
  leggings: null,
  accessory1: null,
  accessory2: null,
  accessory3: null,
  accessory4: null,
  accessory5: null,
});

const createDefaultLoadout = (name: string, id: string): Loadout => ({
  id,
  name,
  gearSlots: createDefaultGearSlots(),
  weapon: null,
  numberOfEnemies: 1,
  selectedBuffs: [],
});

interface LoadoutStore {
  loadouts: Loadout[];
  activeTabIndex: number;
  addLoadout: () => void;
  removeLoadout: (index: number) => void;
  updateLoadout: (updates: Partial<Loadout>) => void;
  setActiveTab: (index: number) => void;
}

export const useLoadoutStore = create<LoadoutStore>((set, get) => ({
  loadouts: [
    createDefaultLoadout('Loadout A', 'loadout-a'),
    createDefaultLoadout('Loadout B', 'loadout-b'),
  ],
  activeTabIndex: 0,

  addLoadout: () => {
    const { loadouts } = get();
    const newIndex = loadouts.length;
    const newLoadout = createDefaultLoadout(
      `Loadout ${String.fromCharCode(65 + newIndex)}`,
      `loadout-${Date.now()}`
    );
    set({
      loadouts: [...loadouts, newLoadout],
      activeTabIndex: newIndex,
    });
  },

  removeLoadout: (index: number) => {
    const { loadouts, activeTabIndex } = get();
    if (loadouts.length <= 1) return; // Don't allow removing the last loadout

    const newLoadouts = loadouts.filter((_, i) => i !== index);
    const newActiveIndex =
      activeTabIndex >= newLoadouts.length
        ? newLoadouts.length - 1
        : activeTabIndex >= index
        ? activeTabIndex - 1
        : activeTabIndex;

    set({
      loadouts: newLoadouts,
      activeTabIndex: newActiveIndex,
    });
  },

  updateLoadout: (updates: Partial<Loadout>) => {
    const { loadouts, activeTabIndex } = get();
    const updatedLoadouts = loadouts.map((loadout, index) =>
      index === activeTabIndex ? { ...loadout, ...updates } : loadout
    );
    set({ loadouts: updatedLoadouts });
  },

  setActiveTab: (index: number) => {
    set({ activeTabIndex: index });
  },
}));
