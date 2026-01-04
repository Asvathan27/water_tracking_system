"use client";

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

type IntakeLoggerProps = {
  onLog: (amount: number) => void;
};

const presetAmounts = [250, 500, 750];

const IntakeLogger = ({ onLog }: IntakeLoggerProps) => {
  const [customAmount, setCustomAmount] = useState('');
  const { toast } = useToast();

  const handleLog = (amount: number) => {
    if (amount > 0) {
      onLog(amount);
      toast({
        title: "Intake Logged!",
        description: `You've logged ${amount}ml of water.`,
      });
    }
  };

  const handleCustomLog = () => {
    const amount = parseInt(customAmount, 10);
    if (!isNaN(amount) && amount > 0) {
      handleLog(amount);
      setCustomAmount('');
    } else {
      toast({
        variant: 'destructive',
        title: "Invalid Amount",
        description: "Please enter a valid positive number.",
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        {presetAmounts.map((amount) => (
          <Button
            key={amount}
            variant="outline"
            className="h-20 flex-col gap-1 text-lg transition-transform hover:scale-105 active:scale-95"
            onClick={() => handleLog(amount)}
          >
            <span className="font-bold">{amount}</span>
            <span className="text-xs text-muted-foreground">ml</span>
          </Button>
        ))}
      </div>
      <div className="flex gap-2">
        <Input
          type="number"
          placeholder="Custom amount (ml)"
          value={customAmount}
          onChange={(e) => setCustomAmount(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleCustomLog()}
        />
        <Button onClick={handleCustomLog} aria-label="Log custom amount">
          <Plus className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

export default IntakeLogger;
