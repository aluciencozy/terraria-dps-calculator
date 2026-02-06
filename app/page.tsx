import { LoadoutTabs } from '@/components/calculator/LoadoutTabs';
import { GearSelector } from '@/components/calculator/GearSelector';
import { WeaponConfig } from '@/components/calculator/WeaponConfig';
import { DPSChart } from '@/components/calculator/DPSChart';

export default function Home() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold">Terraria DPS Calculator</h1>
        <LoadoutTabs />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <GearSelector />
        <WeaponConfig />
      </div>

      <DPSChart />
    </div>
  );
}
