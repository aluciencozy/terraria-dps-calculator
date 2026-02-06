'use client';

import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { useLoadoutStore } from '@/store/useLoadoutStore';

export function LoadoutTabs() {
  const { loadouts, activeTabIndex, setActiveTab, addLoadout, removeLoadout } =
    useLoadoutStore();

  return (
    <div className="flex items-center gap-2">
      <Tabs
        value={activeTabIndex.toString()}
        onValueChange={(value) => setActiveTab(parseInt(value))}
        className="flex-1"
      >
        <TabsList className="flex flex-wrap gap-1">
          {loadouts.map((loadout, index) => (
            <TabsTrigger
              key={loadout.id}
              value={index.toString()}
              className="group relative flex items-center gap-2 pr-7" 
            >
              <span>{loadout.name}</span>
              {loadouts.length > 1 && (
                <Button
                  asChild // <--- THE FIX: Tells Shadcn to render the child element instead of a <button>
                  variant="ghost"
                  size="icon-xs"
                  className="absolute right-1 top-1/2 -translate-y-1/2 h-4 w-4 rounded-full p-0 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-destructive/20"
                  onClick={(e) => {
                    e.stopPropagation(); // Prevents clicking 'X' from switching tabs
                    removeLoadout(index);
                  }}
                >
                  {/* We render a span here so it becomes <button><span/></button> (Valid HTML) */}
                  <span role="button" tabIndex={0}>
                    <X className="h-3 w-3" />
                  </span>
                </Button>
              )}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <Button onClick={addLoadout} variant="outline" size="icon">
        +
      </Button>
    </div>
  );
}