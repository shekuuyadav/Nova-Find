"use client";

import { History, Trash2, Smartphone, Waypoints, Network } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { type SearchResult } from "@/lib/types";
import { formatDistanceToNow } from "date-fns";

type HistoryPanelProps = {
  history: SearchResult[];
  onSelect: (item: SearchResult) => void;
  onClear: () => void;
};

function getIconForIdentifier(identifier: string) {
  // Simple check for identifier type
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(identifier)) {
    return <Network className="size-4 text-muted-foreground" />;
  }
  if (/^\+?\d{7,}$/.test(identifier)) {
    return <Smartphone className="size-4 text-muted-foreground" />;
  }
  return <Waypoints className="size-4 text-muted-foreground" />;
}

export function HistoryPanel({ history, onSelect, onClear }: HistoryPanelProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold flex items-center gap-2 text-sidebar-foreground">
          <History className="size-5" />
          Search History
        </h3>
        {history.length > 0 && (
          <Button variant="ghost" size="icon" onClick={onClear} className="size-7 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground">
            <Trash2 className="size-4" />
            <span className="sr-only">Clear History</span>
          </Button>
        )}
      </div>
      {history.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-center">
          <p className="text-sm text-sidebar-foreground/70">
            Your recent searches will appear here.
          </p>
        </div>
      ) : (
        <ScrollArea className="flex-1">
          <div className="space-y-2 pr-2">
            {history.map((item) => (
              <button
                key={item.id}
                onClick={() => onSelect(item)}
                className="w-full text-left p-2 rounded-md hover:bg-sidebar-accent transition-colors flex items-start gap-3"
              >
                <div className="pt-1">{getIconForIdentifier(item.identifier)}</div>
                <div className="flex-1">
                  <p className="font-medium text-sidebar-foreground truncate">{item.identifier}</p>
                  <p className="text-xs text-sidebar-foreground/70">
                    {formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      )}
    </div>
  );
}
