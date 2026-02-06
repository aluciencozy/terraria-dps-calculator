'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useLoadoutStore } from '@/store/useLoadoutStore';
import { getAllArmorPieces, ACCESSORIES } from '@/lib/terraria-data';
import { Armor, Accessory } from '@/types';

export function GearSelector() {
  const { loadouts, activeTabIndex, updateLoadout } = useLoadoutStore();
  const activeLoadout = loadouts[activeTabIndex];
  const allArmor = getAllArmorPieces();

  const updateGearSlot = (
    slot: keyof typeof activeLoadout.gearSlots,
    value: Armor | Accessory | null
  ) => {
    updateLoadout({
      gearSlots: {
        ...activeLoadout.gearSlots,
        [slot]: value,
      },
    });
  };

  const renderArmorSlot = (
    label: string,
    slot: 'helmet' | 'chestplate' | 'leggings'
  ) => {
    const currentValue = activeLoadout.gearSlots[slot];
    const slotFilter = (armor: Armor) => {
      if (slot === 'helmet') return armor.id.includes('helmet');
      if (slot === 'chestplate') return armor.id.includes('chestplate');
      if (slot === 'leggings') return armor.id.includes('leggings');
      return false;
    };
    
    return (
      <div className="space-y-2">
        <Label>{label}</Label>
        <Select
          value={currentValue?.id || 'none'}
          onValueChange={(value) => {
            updateGearSlot(
              slot,
              value === 'none' ? null : allArmor.find((a) => a.id === value) || null
            );
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="None" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">None</SelectItem>
            {allArmor
              .filter(slotFilter)
              .map((armor) => (
                <SelectItem key={armor.id} value={armor.id}>
                  {armor.name}
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
      </div>
    );
  };

  const renderAccessorySlot = (label: string, slot: keyof typeof activeLoadout.gearSlots) => {
    const currentValue = activeLoadout.gearSlots[slot] as Accessory | null;
    return (
      <div className="space-y-2">
        <Label>{label}</Label>
        <Select
          value={currentValue?.id || 'none'}
          onValueChange={(value) => {
            updateGearSlot(
              slot,
              value === 'none' ? null : ACCESSORIES.find((a) => a.id === value) || null
            );
          }}
        >
          <SelectTrigger>
            <SelectValue placeholder="None" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">None</SelectItem>
            {ACCESSORIES.map((accessory) => (
              <SelectItem key={accessory.id} value={accessory.id}>
                {accessory.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Gear</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-4">
          <h3 className="text-sm font-semibold">Armor</h3>
          {renderArmorSlot('Helmet', 'helmet')}
          {renderArmorSlot('Chestplate', 'chestplate')}
          {renderArmorSlot('Leggings', 'leggings')}
        </div>
        <div className="space-y-4">
          <h3 className="text-sm font-semibold">Accessories</h3>
          {renderAccessorySlot('Accessory 1', 'accessory1')}
          {renderAccessorySlot('Accessory 2', 'accessory2')}
          {renderAccessorySlot('Accessory 3', 'accessory3')}
          {renderAccessorySlot('Accessory 4', 'accessory4')}
          {renderAccessorySlot('Accessory 5', 'accessory5')}
        </div>
      </CardContent>
    </Card>
  );
}
