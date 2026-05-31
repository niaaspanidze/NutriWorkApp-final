import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { CourierTracker } from "@/components/CourierTracker";
import { TimePickerModal } from "@/components/TimePickerModal";
import { MealChangeModal } from "@/components/MealChangeModal";
import { MealCard, MealData } from "@/components/MealCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

import mealMonSrc from "@/assets/meal-mon.png";
import mealTueSrc from "@/assets/meal-tue.png";
import mealWedSrc from "@/assets/meal-wed.png";
import mealThuSrc from "@/assets/meal-thu.png";
import mealFriSrc from "@/assets/meal-fri.png";
import { motion } from "framer-motion";

const INITIAL_MEALS: MealData[] = [
  { id: "1", day: "MON", name: "Mediterranean Grain Bowl", calories: 650, imageSrc: mealMonSrc, macros: { protein: 42, fat: 28, carbs: 65 } },
  { id: "2", day: "TUE", name: "Georgian Chicken Salad", calories: 580, imageSrc: mealTueSrc, macros: { protein: 55, fat: 22, carbs: 30 } },
  { id: "3", day: "WED", name: "Asian Noodle Bowl with Tofu", calories: 620, imageSrc: mealWedSrc, macros: { protein: 35, fat: 20, carbs: 75 } },
  { id: "4", day: "THU", name: "Turkish Red Lentil Soup", calories: 510, imageSrc: mealThuSrc, macros: { protein: 28, fat: 15, carbs: 60 } },
  { id: "5", day: "FRI", name: "Italian Quinoa Plate", calories: 590, imageSrc: mealFriSrc, macros: { protein: 30, fat: 25, carbs: 55 } },
];

export function Dashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [syncTimes, setSyncTimes] = useState(false);
  const [times, setTimes] = useState<Record<string, string>>({
    MON: "12:30", TUE: "12:30", WED: "12:30", THU: "12:30", FRI: "12:30"
  });
  
  const [meals, setMeals] = useState<MealData[]>(INITIAL_MEALS);
  
  const [timeModalOpen, setTimeModalOpen] = useState(false);
  const [editingDay, setEditingDay] = useState<string | null>(null);
  
  const [mealModalOpen, setMealModalOpen] = useState(false);
  const [editingMealId, setEditingMealId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setLocation("/auth");
    }
  }, [user, setLocation]);

  if (!user) return null;

  const handleTimeChange = (newTime: string) => {
    if (syncTimes) {
      setTimes({ MON: newTime, TUE: newTime, WED: newTime, THU: newTime, FRI: newTime });
    } else if (editingDay) {
      setTimes({ ...times, [editingDay]: newTime });
    }
  };

  const handleMealChange = (newMeal: Partial<MealData>) => {
    setMeals(meals.map(m => m.id === editingMealId ? { ...m, ...newMeal } : m));
  };

  const firstName = user.name.split(" ")[0];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-muted/30">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container max-w-screen-xl mx-auto px-4 md:px-8 space-y-12">
          
          {/* Top Greeting & Banner */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
                  Good week ahead, <span className="text-primary">{firstName}</span>! 👋
                </h1>
                <p className="text-muted-foreground font-medium mt-2">Mon May 31, 2026</p>
              </div>
            </div>

            <Card className="bg-primary/10 border-primary/20 shadow-sm overflow-hidden relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
              <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Badge className="bg-primary text-primary-foreground border-none font-bold uppercase tracking-wider">
                      ● Active
                    </Badge>
                    <span className="font-bold text-foreground text-lg">Balance Menu</span>
                  </div>
                  <p className="text-muted-foreground text-sm font-medium">
                    One delivery per working day • 10:00 AM – 6:00 PM
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-foreground">Current Week</p>
                  <p className="text-sm text-muted-foreground">May 31 - Jun 4</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Courier Tracking */}
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-6">Today's Delivery</h2>
            <CourierTracker />
          </section>

          {/* Delivery Times */}
          <section>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <h2 className="text-2xl font-bold text-foreground">Delivery Times</h2>
              <div className="flex items-center space-x-2 bg-card px-4 py-2 rounded-full border border-border shadow-sm">
                <Switch 
                  id="sync-times" 
                  checked={syncTimes} 
                  onCheckedChange={setSyncTimes}
                  className="data-[state=checked]:bg-primary" 
                />
                <Label htmlFor="sync-times" className="text-sm font-medium cursor-pointer">Keep same time all week</Label>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {Object.entries(times).map(([day, time], index) => (
                <motion.div
                  key={day}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="border-border shadow-sm hover:border-primary/50 transition-colors">
                    <CardContent className="p-4 text-center flex flex-col items-center">
                      <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">{day}</span>
                      <span className="text-3xl font-extrabold text-foreground mb-4">{time}</span>
                      <button 
                        className="text-sm font-bold text-primary hover:text-primary/80 transition-colors"
                        onClick={() => {
                          setEditingDay(day);
                          setTimeModalOpen(true);
                        }}
                      >
                        Change
                      </button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Meal Selection Grid */}
          <section>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <h2 className="text-2xl font-bold text-foreground">This Week's Meals</h2>
              
              <Tabs defaultValue="balance" className="w-[300px]">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="slim">SlimMenu</TabsTrigger>
                  <TabsTrigger value="balance">BalanceMenu</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {meals.map((meal, index) => (
                <motion.div
                  key={meal.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="h-full"
                >
                  <MealCard 
                    meal={meal} 
                    onChangeClick={() => {
                      setEditingMealId(meal.id);
                      setMealModalOpen(true);
                    }} 
                  />
                </motion.div>
              ))}
            </div>
          </section>
          
        </div>
      </main>

      <Footer />

      <TimePickerModal 
        open={timeModalOpen} 
        onOpenChange={setTimeModalOpen} 
        currentValue={editingDay ? times[editingDay] : "12:30"}
        onSelect={handleTimeChange}
        title={syncTimes ? "Select Time for All Week" : `Select Time for ${editingDay}`}
      />

      <MealChangeModal
        open={mealModalOpen}
        onOpenChange={setMealModalOpen}
        onSelect={handleMealChange}
        currentMealId={editingMealId}
      />
    </div>
  );
}
