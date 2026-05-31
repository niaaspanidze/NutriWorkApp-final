import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { MealData } from "./MealCard";

import mealMonSrc from "@/assets/meal-mon.png";
import mealTueSrc from "@/assets/meal-tue.png";
import mealWedSrc from "@/assets/meal-wed.png";
import mealThuSrc from "@/assets/meal-thu.png";
import mealFriSrc from "@/assets/meal-fri.png";

type MealChangeModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelect: (meal: Partial<MealData>) => void;
  currentMealId: string | null;
};

const ALTERNATIVES = [
  { name: "Mediterranean Bowl", calories: 520, imageSrc: mealMonSrc, macros: { protein: 40, fat: 25, carbs: 50 } },
  { name: "Asian Noodle Bowl", calories: 550, imageSrc: mealWedSrc, macros: { protein: 35, fat: 20, carbs: 75 } },
  { name: "Turkish Lentil Stew", calories: 410, imageSrc: mealThuSrc, macros: { protein: 28, fat: 15, carbs: 60 } },
  { name: "Georgian Chicken Salad", calories: 480, imageSrc: mealTueSrc, macros: { protein: 55, fat: 22, carbs: 30 } },
  { name: "Italian Quinoa Plate", calories: 490, imageSrc: mealFriSrc, macros: { protein: 30, fat: 25, carbs: 55 } },
];

export function MealChangeModal({ open, onOpenChange, onSelect, currentMealId }: MealChangeModalProps) {
  if (!currentMealId) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Choose Alternative Meal</DialogTitle>
        </DialogHeader>
        
        <ScrollArea className="max-h-[60vh] pr-4 mt-4">
          <div className="space-y-4">
            {ALTERNATIVES.map((alt, idx) => (
              <div key={idx} className="flex gap-4 p-3 rounded-2xl border border-border bg-card hover:border-primary/50 transition-colors">
                <div className="w-24 h-24 rounded-xl overflow-hidden shrink-0">
                  <img src={alt.imageSrc} alt={alt.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <h4 className="font-bold text-foreground text-lg leading-tight">{alt.name}</h4>
                    <span className="text-accent font-bold text-sm">{alt.calories} kcal</span>
                  </div>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="text-[10px] py-0 px-1.5 h-5 bg-blue-50 text-blue-700 border-blue-200">
                      P: {alt.macros.protein}g
                    </Badge>
                    <Badge variant="outline" className="text-[10px] py-0 px-1.5 h-5 bg-yellow-50 text-yellow-700 border-yellow-200">
                      F: {alt.macros.fat}g
                    </Badge>
                    <Badge variant="outline" className="text-[10px] py-0 px-1.5 h-5 bg-green-50 text-green-700 border-green-200">
                      C: {alt.macros.carbs}g
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center">
                  <Button 
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-sm"
                    onClick={() => {
                      onSelect({ name: alt.name, calories: alt.calories, imageSrc: alt.imageSrc, macros: alt.macros });
                      onOpenChange(false);
                    }}
                  >
                    Select
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
