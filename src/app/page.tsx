"use client";

import { useState, useEffect, useMemo } from 'react';
import { Settings, Droplet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ProgressCircle from '@/components/hydrate/ProgressCircle';
import IntakeLogger from '@/components/hydrate/IntakeLogger';
import IntakeHistory from '@/components/hydrate/IntakeHistory';
import GoalSetter from '@/components/hydrate/GoalSetter';
import { Skeleton } from '@/components/ui/skeleton';

export type IntakeLog = {
  amount: number;
  timestamp: Date;
};

export default function Home() {
  const [goal, setGoal] = useState(2000); // Default 2000ml
  const [logs, setLogs] = useState<IntakeLog[]>([]);
  const [isGoalSetterOpen, setIsGoalSetterOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    // Load from localStorage on mount
    try {
      const savedGoal = localStorage.getItem('hydrate-daily-goal');
      if (savedGoal) {
        setGoal(JSON.parse(savedGoal));
      }
      const savedLogs = localStorage.getItem('hydrate-daily-logs');
      if (savedLogs) {
        const parsedLogs: IntakeLog[] = JSON.parse(savedLogs).map((log: any) => ({ ...log, timestamp: new Date(log.timestamp) }));
        
        const todayStart = new Date();
        todayStart.setHours(0, 0, 0, 0);

        const todaysLogs = parsedLogs.filter(log => log.timestamp >= todayStart);

        setLogs(todaysLogs);
      }
    } catch (error) {
      console.error("Failed to load data from localStorage", error);
    } finally {
      setIsMounted(true);
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      try {
        localStorage.setItem('hydrate-daily-goal', JSON.stringify(goal));
        localStorage.setItem('hydrate-daily-logs', JSON.stringify(logs));
      } catch (error) {
        console.error("Failed to save data to localStorage", error);
      }
    }
  }, [goal, logs, isMounted]);

  const totalIntake = useMemo(() => {
    return logs.reduce((total, log) => total + log.amount, 0);
  }, [logs]);

  const progress = useMemo(() => {
    if (goal === 0) return 0;
    return Math.min((totalIntake / goal) * 100, 100);
  }, [totalIntake, goal]);

  const addLog = (amount: number) => {
    const newLog = { amount, timestamp: new Date() };
    setLogs(prevLogs => [newLog, ...prevLogs]);
  };

  const deleteLog = (timestamp: Date) => {
    setLogs(prevLogs => prevLogs.filter(log => log.timestamp.getTime() !== timestamp.getTime()));
  }

  if (!isMounted) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-md mx-auto space-y-6">
         <header className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Droplet className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold font-headline">Hydrate Daily</h1>
          </div>
          <Skeleton className="w-10 h-10 rounded-full" />
        </header>
        <Skeleton className="h-64 w-full rounded-lg" />
        <Skeleton className="h-48 w-full rounded-lg" />
        <Skeleton className="h-56 w-full rounded-lg" />
      </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12">
      <div className="w-full max-w-md mx-auto">
        <header className="flex justify-between items-center mb-6 animate-in fade-in-0 slide-in-from-top-4 duration-500">
          <div className="flex items-center gap-2">
            <Droplet className="w-8 h-8 text-primary" />
            <h1 className="text-2xl font-bold font-headline">Hydrate Daily</h1>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsGoalSetterOpen(true)} aria-label="Open settings">
            <Settings className="w-6 h-6" />
          </Button>
        </header>

        <div className="space-y-6">
          <Card className="shadow-lg animate-in fade-in-0 slide-in-from-top-6 duration-500 delay-100">
            <CardContent className="p-6 flex flex-col items-center">
              <ProgressCircle value={progress} />
              <div className="text-center mt-4">
                <p className="text-4xl font-bold font-headline text-primary">{totalIntake}<span className="text-lg text-muted-foreground ml-1">ml</span></p>
                <p className="text-muted-foreground">of {goal}ml goal</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-lg animate-in fade-in-0 slide-in-from-top-8 duration-500 delay-200">
            <CardHeader>
              <CardTitle>Log Intake</CardTitle>
            </CardHeader>
            <CardContent>
              <IntakeLogger onLog={addLog} />
            </CardContent>
          </Card>

          <Card className="shadow-lg animate-in fade-in-0 slide-in-from-top-10 duration-500 delay-300">
            <CardHeader>
              <CardTitle>Today's History</CardTitle>
            </CardHeader>
            <CardContent>
              <IntakeHistory logs={logs} onDelete={deleteLog} />
            </CardContent>
          </Card>
        </div>

        <GoalSetter
          isOpen={isGoalSetterOpen}
          onOpenChange={setIsGoalSetterOpen}
          currentGoal={goal}
          onSetGoal={setGoal}
        />
      </div>
    </main>
  );
}
