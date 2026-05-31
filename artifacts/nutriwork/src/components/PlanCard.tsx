import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export type PlanData = {
  id: string;
  name: string;
  price: number;
  calories: string;
  features: string[];
  isPopular?: boolean;
};

type PlanCardProps = {
  plan: PlanData;
  onSelect?: () => void;
  isSelected?: boolean;
  buttonText?: string;
};

export function PlanCard({ plan, onSelect, isSelected, buttonText = "Choose Plan" }: PlanCardProps) {
  return (
    <motion.div whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="h-full">
      <Card className={cn(
        "h-full flex flex-col relative transition-all duration-300",
        plan.isPopular ? "border-primary shadow-md" : "border-border shadow-sm",
        isSelected ? "ring-2 ring-primary border-primary bg-primary/5" : "hover:border-primary/50 hover:shadow-md"
      )}>
        {plan.isPopular && (
          <div className="absolute -top-4 left-0 right-0 flex justify-center">
            <Badge className="bg-accent text-accent-foreground border-none font-bold px-3 py-1 shadow-sm uppercase tracking-wide">
              ⭐ Most Popular
            </Badge>
          </div>
        )}
        <CardHeader className="text-center pt-8 pb-4">
          <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
          <div className="mt-4 flex items-baseline justify-center gap-1">
            <span className="text-4xl font-extrabold text-foreground">{plan.price}</span>
            <span className="text-muted-foreground font-medium">GEL / week</span>
          </div>
          <p className="text-sm font-medium text-primary bg-primary/10 inline-block px-3 py-1 rounded-full mt-3 mx-auto">
            {plan.calories}
          </p>
        </CardHeader>
        <CardContent className="flex-grow">
          <ul className="space-y-3 mt-4">
            {plan.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm text-muted-foreground leading-tight">{feature}</span>
              </li>
            ))}
          </ul>
        </CardContent>
        <CardFooter className="pt-4 pb-8 px-6">
          <Button 
            className={cn(
              "w-full font-bold text-base h-12 transition-all",
              plan.isPopular ? "bg-primary hover:bg-primary/90" : (isSelected ? "bg-primary hover:bg-primary/90" : "bg-secondary hover:bg-secondary/90")
            )}
            onClick={onSelect}
          >
            {buttonText}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
