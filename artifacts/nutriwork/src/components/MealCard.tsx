import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export type MealData = {
  id: string;
  day: string;
  name: string;
  calories: number;
  imageSrc: string;
  macros?: {
    protein: number;
    fat: number;
    carbs: number;
  };
};

type MealCardProps = {
  meal: MealData;
  isGuest?: boolean;
  onChangeClick?: () => void;
};

export function MealCard({ meal, isGuest, onChangeClick }: MealCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
      <Card className="overflow-hidden border border-card-border shadow-sm hover:shadow-md transition-shadow h-full flex flex-col group">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <img
            src={meal.imageSrc}
            alt={meal.name}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          />
          {isGuest && (
            <div className="absolute top-3 right-3">
              <Badge variant="secondary" className="bg-white/90 text-foreground backdrop-blur-sm border-none shadow-sm font-semibold">
                Guest Preview
              </Badge>
            </div>
          )}
          <div className="absolute bottom-3 left-3">
            <Badge className="bg-primary/90 text-white backdrop-blur-sm border-none shadow-sm uppercase tracking-wider font-bold">
              {meal.day}
            </Badge>
          </div>
        </div>
        <CardContent className="p-5 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2 gap-2">
            <h3 className="font-bold text-lg leading-tight line-clamp-2">{meal.name}</h3>
          </div>
          
          <div className="flex items-center text-muted-foreground text-sm font-medium mb-4">
            <span className="text-accent font-bold text-base">{meal.calories} kcal</span>
          </div>

          {meal.macros && (
            <div className="flex flex-wrap gap-2 mb-4 mt-auto">
              <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                P: {meal.macros.protein}g
              </Badge>
              <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                F: {meal.macros.fat}g
              </Badge>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                C: {meal.macros.carbs}g
              </Badge>
            </div>
          )}

          {!isGuest && onChangeClick && (
            <Button 
              variant="outline" 
              className="w-full mt-auto border-primary text-primary hover:bg-primary/10"
              onClick={onChangeClick}
            >
              Change Meal
            </Button>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
