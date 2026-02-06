'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useLoadoutStore } from '@/store/useLoadoutStore';
import { WEAPONS, BUFFS } from '@/lib/terraria-data';

export function WeaponConfig() {
  const { loadouts, activeTabIndex, updateLoadout } = useLoadoutStore();
  const activeLoadout = loadouts[activeTabIndex];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weapon & Configuration</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>Weapon</Label>
          <Select
            value={activeLoadout.weapon?.id || 'none'}
            onValueChange={(value) => {
              updateLoadout({
                weapon: value === 'none' ? null : WEAPONS.find((w) => w.id === value) || null,
              });
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select a weapon" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              {WEAPONS.map((weapon) => (
                <SelectItem key={weapon.id} value={weapon.id}>
                  {weapon.name} ({weapon.damage} damage)
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Number of Enemies: {activeLoadout.numberOfEnemies}</Label>
          <Slider
            value={[activeLoadout.numberOfEnemies]}
            onValueChange={([value]) => {
              updateLoadout({ numberOfEnemies: value });
            }}
            min={1}
            max={50}
            step={1}
          />
        </div>

        <div className="space-y-3">
          <Label>Buffs</Label>
          <div className="space-y-2">
            {BUFFS.map((buff) => {
              const isChecked = activeLoadout.selectedBuffs.includes(buff.id);
              return (
                <div key={buff.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={buff.id}
                    checked={isChecked}
                    onCheckedChange={(checked) => {
                      const newBuffs = checked
                        ? [...activeLoadout.selectedBuffs, buff.id]
                        : activeLoadout.selectedBuffs.filter((id) => id !== buff.id);
                      updateLoadout({ selectedBuffs: newBuffs });
                    }}
                  />
                  <Label
                    htmlFor={buff.id}
                    className="text-sm font-normal cursor-pointer"
                  >
                    {buff.name}
                  </Label>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
