"use client";

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

type GoalSetterProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  currentGoal: number;
  onSetGoal: (goal: number) => void;
};

const GoalSetter = ({ isOpen, onOpenChange, currentGoal, onSetGoal }: GoalSetterProps) => {
  const [newGoal, setNewGoal] = useState(currentGoal.toString());
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      setNewGoal(currentGoal.toString());
    }
  }, [isOpen, currentGoal]);

  const handleSave = () => {
    const goalAmount = parseInt(newGoal, 10);
    if (!isNaN(goalAmount) && goalAmount > 0) {
      onSetGoal(goalAmount);
      onOpenChange(false);
      toast({
        title: 'Goal Updated!',
        description: `Your new daily goal is ${goalAmount}ml.`,
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Invalid Goal',
        description: 'Please enter a valid positive number.',
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Set Your Daily Goal</DialogTitle>
          <DialogDescription>
            Enter your desired daily water intake goal in milliliters (ml).
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="goal" className="text-right">
              Goal (ml)
            </Label>
            <Input
              id="goal"
              type="number"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              className="col-span-3"
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Goal</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default GoalSetter;
