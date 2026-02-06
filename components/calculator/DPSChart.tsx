'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useLoadoutStore } from '@/store/useLoadoutStore';
import { BUFFS, ACCESSORIES } from '@/lib/terraria-data';
import { useMemo } from 'react';

// Calculate DPS based on weapon damage, defense, and modifiers
const calculateDPS = (
  baseDamage: number,
  defense: number,
  damageBonus: number,
  attackSpeed: number,
  critChance: number
): number => {
  // Damage calculation: (baseDamage - defense) * (1 + damageBonus/100)
  const effectiveDamage = Math.max(1, baseDamage - defense) * (1 + damageBonus / 100);
  
  // Critical hit calculation: average damage with crits
  const critMultiplier = 1 + (critChance / 100) * 1.0; // 100% crit damage bonus
  
  // Attack speed affects DPS linearly
  const dps = effectiveDamage * critMultiplier * attackSpeed;
  
  return Math.max(0, dps);
};

export function DPSChart() {
  const { loadouts } = useLoadoutStore();

  const chartData = useMemo(() => {
    const defenseRange = Array.from({ length: 101 }, (_, i) => i); // 0-100 defense
    const dataPoints: Array<{ defense: number; [key: string]: number }> = [];

    defenseRange.forEach((defense) => {
      const dataPoint: { defense: number; [key: string]: number } = {
        defense,
      };

      loadouts.forEach((loadout) => {
        if (!loadout.weapon) {
          dataPoint[loadout.id] = 0;
          return;
        }

        // Calculate total damage bonus from accessories
        let totalDamageBonus = 0;
        let totalAttackSpeed = loadout.weapon.speed;
        let totalCritChance = 0;

        // Sum accessory bonuses
        Object.values(loadout.gearSlots).forEach((item) => {
          if (item && 'damageBonus' in item) {
            const accessory = item as typeof ACCESSORIES[0];
            totalDamageBonus += accessory.damageBonus || 0;
            totalAttackSpeed *= 1 + (accessory.attackSpeed || 0) / 100;
            totalCritChance += accessory.critChance || 0;
          }
        });

        // Sum buff bonuses
        loadout.selectedBuffs.forEach((buffId) => {
          const buff = BUFFS.find((b) => b.id === buffId);
          if (buff) {
            totalDamageBonus += buff.damageBonus || 0;
            totalCritChance += buff.critChance || 0;
          }
        });

        const dps = calculateDPS(
          loadout.weapon.damage,
          defense,
          totalDamageBonus,
          totalAttackSpeed,
          totalCritChance
        );

        dataPoint[loadout.id] = Math.round(dps * 100) / 100; // Round to 2 decimals
      });

      dataPoints.push(dataPoint);
    });

    return dataPoints;
  }, [loadouts]);

  const colors = [
    '#3b82f6', // blue
    '#ef4444', // red
    '#10b981', // green
    '#f59e0b', // amber
    '#8b5cf6', // purple
    '#ec4899', // pink
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>DPS vs Defense</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="defense"
              label={{ value: 'Enemy Defense', position: 'insideBottom', offset: -5 }}
            />
            <YAxis
              label={{ value: 'DPS', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip />
            <Legend />
            {loadouts.map((loadout, index) => (
              <Line
                key={loadout.id}
                type="monotone"
                dataKey={loadout.id}
                stroke={colors[index % colors.length]}
                strokeWidth={2}
                name={loadout.name}
                dot={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
