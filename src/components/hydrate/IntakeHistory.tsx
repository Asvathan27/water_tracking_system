"use client";

import type { IntakeLog } from '@/app/page';
import { Trash2, GlassWater } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { format } from 'date-fns';

type IntakeHistoryProps = {
  logs: IntakeLog[];
  onDelete: (timestamp: Date) => void;
};

const IntakeHistory = ({ logs, onDelete }: IntakeHistoryProps) => {
  if (logs.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-8 space-y-2">
        <GlassWater className="w-10 h-10 mx-auto text-muted-foreground/50" />
        <p>No water logged yet today.</p>
        <p className="text-sm">Start hydrating!</p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-48">
      <ul className="space-y-3 pr-4">
        {logs.map((log) => (
          <li key={log.timestamp.getTime()} className="flex items-center justify-between p-2 rounded-md bg-secondary/50 animate-in fade-in-0 slide-in-from-top-2 duration-300">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-background rounded-full">
                <GlassWater className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold">{log.amount} ml</p>
                <p className="text-xs text-muted-foreground">
                  {format(log.timestamp, 'p')}
                </p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="w-8 h-8 group" onClick={() => onDelete(log.timestamp)} aria-label={`Delete log of ${log.amount}ml`}>
              <Trash2 className="w-4 h-4 text-muted-foreground transition-colors group-hover:text-destructive" />
            </Button>
          </li>
        ))}
      </ul>
    </ScrollArea>
  );
};

export default IntakeHistory;
