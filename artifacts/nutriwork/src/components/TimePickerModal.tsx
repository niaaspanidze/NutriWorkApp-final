import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type TimePickerModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentValue: string;
  onSelect: (time: string) => void;
  title: string;
};

const TIMES = ["10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00"];

export function TimePickerModal({ open, onOpenChange, currentValue, onSelect, title }: TimePickerModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-center">{title}</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-4 gap-3 py-6">
          {TIMES.map((time) => (
            <button
              key={time}
              onClick={() => {
                onSelect(time);
                onOpenChange(false);
              }}
              className={cn(
                "py-3 rounded-xl font-bold text-sm transition-all duration-200 border-2",
                currentValue === time 
                  ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-105" 
                  : "border-border bg-card text-foreground hover:border-primary/50 hover:bg-primary/5"
              )}
            >
              {time}
            </button>
          ))}
        </div>
        <div className="flex justify-center">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
