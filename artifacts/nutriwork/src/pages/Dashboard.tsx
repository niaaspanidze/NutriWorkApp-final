import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { CourierTracker } from "@/components/CourierTracker";
import { TimePickerModal } from "@/components/TimePickerModal";
import { MealChangeModal } from "@/components/MealChangeModal";
import { MealCard, MealData } from "@/components/MealCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Pencil, PauseCircle, PlayCircle, XCircle } from "lucide-react";

import mealMonSrc from "@/assets/meal-mon.png";
import mealTueSrc from "@/assets/meal-tue.png";
import mealWedSrc from "@/assets/meal-wed.png";
import mealThuSrc from "@/assets/meal-thu.png";
import mealFriSrc from "@/assets/meal-fri.png";
import { motion, AnimatePresence } from "framer-motion";

type PlanId = "slim" | "balance" | "premium";

const PLAN_META: Record<PlanId, { label: string; price: string; kcal: string; color: string; description: string; features: string[] }> = {
  slim: {
    label: "Slim Menu",
    price: "150 GEL / week",
    kcal: "300–450 kcal",
    color: "text-blue-600",
    description: "Calorie-controlled, high-protein salads and light meals for a lean lifestyle.",
    features: ["High protein, low carb", "Light salads & soups", "No added sugars", "5 deliveries / week"],
  },
  balance: {
    label: "Balance Menu",
    price: "190 GEL / week",
    kcal: "550–650 kcal",
    color: "text-primary",
    description: "Perfectly balanced macros to keep you energised and focused all day.",
    features: ["Balanced macros", "Sustained energy", "Flexible meal swapping", "5 deliveries / week"],
  },
  premium: {
    label: "Premium Menu",
    price: "250 GEL / week",
    kcal: "650–800 kcal",
    color: "text-amber-600",
    description: "Chef's exclusive cuisine with premium imported ingredients and healthy gourmet snacks.",
    features: ["Chef's specials", "Premium ingredients", "Healthy snacks included", "Priority delivery"],
  },
};

const SLIM_MEALS: MealData[] = [
  { id: "s1", day: "MON", name: "Greek Salad with Grilled Chicken", calories: 340, imageSrc: mealTueSrc, macros: { protein: 38, fat: 12, carbs: 18 } },
  { id: "s2", day: "TUE", name: "Tuna Niçoise Salad", calories: 310, imageSrc: mealMonSrc, macros: { protein: 35, fat: 10, carbs: 20 } },
  { id: "s3", day: "WED", name: "Cucumber & Mint Detox Bowl", calories: 290, imageSrc: mealWedSrc, macros: { protein: 22, fat: 8, carbs: 30 } },
  { id: "s4", day: "THU", name: "Spinach & Lentil Soup", calories: 320, imageSrc: mealThuSrc, macros: { protein: 28, fat: 7, carbs: 35 } },
  { id: "s5", day: "FRI", name: "Arugula & Quinoa Light Plate", calories: 360, imageSrc: mealFriSrc, macros: { protein: 24, fat: 11, carbs: 38 } },
];

const BALANCE_MEALS: MealData[] = [
  { id: "b1", day: "MON", name: "Mediterranean Grain Bowl", calories: 620, imageSrc: mealMonSrc, macros: { protein: 42, fat: 28, carbs: 65 } },
  { id: "b2", day: "TUE", name: "Georgian Chicken Salad", calories: 580, imageSrc: mealTueSrc, macros: { protein: 55, fat: 22, carbs: 30 } },
  { id: "b3", day: "WED", name: "Asian Noodle Bowl with Tofu", calories: 600, imageSrc: mealWedSrc, macros: { protein: 35, fat: 20, carbs: 75 } },
  { id: "b4", day: "THU", name: "Turkish Red Lentil Soup", calories: 510, imageSrc: mealThuSrc, macros: { protein: 28, fat: 15, carbs: 60 } },
  { id: "b5", day: "FRI", name: "Italian Quinoa Plate", calories: 590, imageSrc: mealFriSrc, macros: { protein: 30, fat: 25, carbs: 55 } },
];

const PREMIUM_MEALS: MealData[] = [
  { id: "p1", day: "MON", name: "Chef's Salmon Tartare & Avocado", calories: 680, imageSrc: mealMonSrc, macros: { protein: 48, fat: 38, carbs: 22 } },
  { id: "p2", day: "TUE", name: "Wagyu Beef & Truffle Bowl", calories: 760, imageSrc: mealTueSrc, macros: { protein: 52, fat: 42, carbs: 28 } },
  { id: "p3", day: "WED", name: "Lobster Bisque with Sourdough", calories: 720, imageSrc: mealWedSrc, macros: { protein: 40, fat: 35, carbs: 55 } },
  { id: "p4", day: "THU", name: "Persian Saffron Rice & Lamb", calories: 750, imageSrc: mealThuSrc, macros: { protein: 55, fat: 30, carbs: 62 } },
  { id: "p5", day: "FRI", name: "Burrata & Heirloom Tomato Plate", calories: 690, imageSrc: mealFriSrc, macros: { protein: 32, fat: 40, carbs: 38 } },
];

const MEALS_BY_PLAN: Record<PlanId, MealData[]> = {
  slim: SLIM_MEALS,
  balance: BALANCE_MEALS,
  premium: PREMIUM_MEALS,
};

function PlanChangeModal({ open, onOpenChange, currentPlan, onSelect }: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  currentPlan: PlanId;
  onSelect: (plan: PlanId) => void;
}) {
  const [selected, setSelected] = useState<PlanId>(currentPlan);

  useEffect(() => { setSelected(currentPlan); }, [currentPlan]);

  const planOrder: PlanId[] = ["slim", "balance", "premium"];
  const borderColors: Record<PlanId, string> = {
    slim: "border-blue-400",
    balance: "border-primary",
    premium: "border-amber-400",
  };
  const bgColors: Record<PlanId, string> = {
    slim: "bg-blue-50",
    balance: "bg-primary/5",
    premium: "bg-amber-50",
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Change Subscription Plan</DialogTitle>
        </DialogHeader>
        <div className="space-y-3 mt-4">
          {planOrder.map((planId) => {
            const meta = PLAN_META[planId];
            const isSelected = selected === planId;
            return (
              <button
                key={planId}
                data-testid={`plan-option-${planId}`}
                onClick={() => setSelected(planId)}
                className={`w-full text-left rounded-2xl border-2 p-4 transition-all ${isSelected ? `${borderColors[planId]} ${bgColors[planId]}` : "border-border bg-card hover:border-muted-foreground/30"}`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`font-extrabold text-lg ${isSelected ? meta.color : "text-foreground"}`}>{meta.label}</span>
                      {planId === "balance" && (
                        <Badge className="bg-primary text-white text-[10px] font-bold uppercase tracking-wider border-none">Popular</Badge>
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm">{meta.kcal} • {meta.description.split(".")[0]}</p>
                    <p className="font-bold text-foreground mt-2">{meta.price}</p>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${isSelected ? `${borderColors[planId]}` : "border-border"}`}>
                    {isSelected && <div className={`w-3 h-3 rounded-full ${planId === "slim" ? "bg-blue-500" : planId === "premium" ? "bg-amber-500" : "bg-primary"}`} />}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        <Button
          data-testid="btn-confirm-plan"
          className="w-full mt-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl py-5"
          onClick={() => {
            onSelect(selected);
            onOpenChange(false);
          }}
        >
          Confirm Plan Change
        </Button>
      </DialogContent>
    </Dialog>
  );
}

export function Dashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  const [activePlan, setActivePlan] = useState<PlanId>("balance");
  const [planModalOpen, setPlanModalOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [isCancelled, setIsCancelled] = useState(false);

  const [syncTimes, setSyncTimes] = useState(false);
  const [times, setTimes] = useState<Record<string, string>>({
    MON: "12:30", TUE: "12:30", WED: "12:30", THU: "12:30", FRI: "12:30",
  });

  const [meals, setMeals] = useState<Record<PlanId, MealData[]>>({
    slim: [...SLIM_MEALS],
    balance: [...BALANCE_MEALS],
    premium: [...PREMIUM_MEALS],
  });

  const [timeModalOpen, setTimeModalOpen] = useState(false);
  const [editingDay, setEditingDay] = useState<string | null>(null);
  const [mealModalOpen, setMealModalOpen] = useState(false);
  const [editingMealId, setEditingMealId] = useState<string | null>(null);

  useEffect(() => {
    if (!user) setLocation("/auth");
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
    setMeals((prev) => ({
      ...prev,
      [activePlan]: prev[activePlan].map((m) =>
        m.id === editingMealId ? { ...m, ...newMeal } : m
      ),
    }));
  };

  const planMeta = PLAN_META[activePlan];
  const firstName = user.name.split(" ")[0];

  const today = new Date();
  const todayLabel = today.toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric" });

  // Compute Mon–Fri of the current week
  const dayOfWeek = today.getDay(); // 0=Sun,1=Mon,...6=Sat
  const diffToMon = (dayOfWeek === 0 ? -6 : 1 - dayOfWeek);
  const monday = new Date(today); monday.setDate(today.getDate() + diffToMon);
  const friday = new Date(monday); friday.setDate(monday.getDate() + 4);
  const weekLabel = `${monday.toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${friday.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;

  const planBannerBg: Record<PlanId, string> = {
    slim: "bg-blue-50 border-blue-200",
    balance: "bg-primary/10 border-primary/20",
    premium: "bg-amber-50 border-amber-200",
  };
  const planBarColor: Record<PlanId, string> = {
    slim: "bg-blue-500",
    balance: "bg-primary",
    premium: "bg-amber-500",
  };
  const planBadgeColor: Record<PlanId, string> = {
    slim: "bg-blue-500 text-white",
    balance: "bg-primary text-white",
    premium: "bg-amber-500 text-white",
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-muted/30">
      <Header />

      <main className="flex-1 py-8">
        <div className="container max-w-screen-xl mx-auto px-4 md:px-8 space-y-12">

          {/* Greeting */}
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
                  Good week ahead, <span className="text-primary">{firstName}</span>! 👋
                </h1>
                <p className="text-muted-foreground font-medium mt-2">{todayLabel}</p>
              </div>
            </div>

            {/* Subscription Banner */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activePlan + String(isPaused) + String(isCancelled)}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2 }}
              >
                {isCancelled ? (
                  <Card className="bg-destructive/5 border-destructive/20 border shadow-sm overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-1 h-full bg-destructive" />
                    <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1.5">
                          <Badge className="bg-destructive text-white border-none font-bold uppercase tracking-wider text-xs">Cancelled</Badge>
                          <span className="font-extrabold text-foreground text-lg">{planMeta.label}</span>
                        </div>
                        <p className="text-muted-foreground text-sm font-medium">Your subscription has been cancelled. You won't be charged next week.</p>
                      </div>
                      <Button
                        data-testid="btn-reactivate"
                        className="bg-primary hover:bg-primary/90 text-white font-bold shrink-0"
                        onClick={() => setIsCancelled(false)}
                      >
                        Reactivate
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <Card className={`${isPaused ? "bg-muted border-border" : planBannerBg[activePlan]} border shadow-sm overflow-hidden relative`}>
                    <div className={`absolute top-0 left-0 w-1 h-full ${isPaused ? "bg-muted-foreground" : planBarColor[activePlan]}`} />
                    <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1.5">
                          <Badge className={`${isPaused ? "bg-muted-foreground text-white" : planBadgeColor[activePlan]} border-none font-bold uppercase tracking-wider text-xs`}>
                            {isPaused ? "⏸ Paused" : "● Active"}
                          </Badge>
                          <span className="font-extrabold text-foreground text-lg">{planMeta.label}</span>
                        </div>
                        <p className="text-muted-foreground text-sm font-medium">
                          {isPaused
                            ? "Deliveries are paused. Resume anytime to continue your plan."
                            : `One delivery per working day • 10:00 AM – 6:00 PM • ${planMeta.kcal}`}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <div className="text-right hidden sm:block mr-2">
                          <p className="text-sm font-bold text-foreground">Current Week</p>
                          <p className="text-sm text-muted-foreground">{weekLabel}</p>
                        </div>
                        {!isPaused && (
                          <Button
                            data-testid="btn-change-plan"
                            variant="outline"
                            size="sm"
                            className="gap-1.5 font-semibold border-border hover:border-foreground/30"
                            onClick={() => setPlanModalOpen(true)}
                          >
                            <Pencil size={13} />
                            Change Plan
                          </Button>
                        )}
                        <Button
                          data-testid="btn-pause-subscription"
                          variant="outline"
                          size="sm"
                          className={`gap-1.5 font-semibold ${isPaused ? "border-primary text-primary hover:bg-primary/10" : "border-border hover:border-foreground/30"}`}
                          onClick={() => setIsPaused(!isPaused)}
                        >
                          {isPaused ? <><PlayCircle size={13} /> Resume</> : <><PauseCircle size={13} /> Pause</>}
                        </Button>
                        <Button
                          data-testid="btn-cancel-subscription"
                          variant="outline"
                          size="sm"
                          className="gap-1.5 font-semibold border-destructive/30 text-destructive hover:bg-destructive/10 hover:border-destructive"
                          onClick={() => setCancelModalOpen(true)}
                        >
                          <XCircle size={13} />
                          Cancel
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            </AnimatePresence>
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
                        data-testid={`btn-change-time-${day}`}
                        className="text-sm font-bold text-primary hover:text-primary/80 transition-colors"
                        onClick={() => { setEditingDay(day); setTimeModalOpen(true); }}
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
            </div>

            <Tabs
              value={activePlan}
              onValueChange={(v) => setActivePlan(v as PlanId)}
              className="w-full"
            >
              <TabsList className="grid w-full max-w-sm grid-cols-3 mb-8 h-11">
                <TabsTrigger value="slim" data-testid="tab-slim" className="font-semibold">Slim</TabsTrigger>
                <TabsTrigger value="balance" data-testid="tab-balance" className="font-semibold">Balance</TabsTrigger>
                <TabsTrigger value="premium" data-testid="tab-premium" className="font-semibold">Premium</TabsTrigger>
              </TabsList>

              {(["slim", "balance", "premium"] as PlanId[]).map((planId) => (
                <TabsContent key={planId} value={planId}>
                  {/* Plan description strip */}
                  <div className={`rounded-2xl px-5 py-3 mb-6 border flex flex-col sm:flex-row sm:items-center gap-2 justify-between ${planBannerBg[planId]}`}>
                    <div>
                      <span className={`font-bold ${PLAN_META[planId].color}`}>{PLAN_META[planId].label}</span>
                      <span className="text-muted-foreground text-sm ml-2">· {PLAN_META[planId].kcal} per meal</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{PLAN_META[planId].description}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    <AnimatePresence mode="wait">
                      {meals[planId].map((meal, index) => (
                        <motion.div
                          key={meal.id}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ delay: index * 0.07 }}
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
                    </AnimatePresence>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </section>

        </div>
      </main>

      <Footer />

      <PlanChangeModal
        open={planModalOpen}
        onOpenChange={setPlanModalOpen}
        currentPlan={activePlan}
        onSelect={(plan) => {
          setActivePlan(plan);
        }}
      />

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

      {/* Cancel Confirmation Modal */}
      <Dialog open={cancelModalOpen} onOpenChange={setCancelModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Cancel Subscription?</DialogTitle>
          </DialogHeader>
          <div className="mt-2 space-y-3">
            <p className="text-muted-foreground">
              You'll still receive deliveries through the end of this week. No further charges will be made.
            </p>
            <div className="bg-muted/60 rounded-2xl p-4 space-y-2 text-sm">
              <div className="flex items-center gap-2 text-foreground font-medium">
                <span className="text-primary">✓</span> No cancellation fee
              </div>
              <div className="flex items-center gap-2 text-foreground font-medium">
                <span className="text-primary">✓</span> Deliveries continue this week
              </div>
              <div className="flex items-center gap-2 text-foreground font-medium">
                <span className="text-primary">✓</span> You can reactivate anytime
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <Button
              variant="outline"
              className="flex-1 font-semibold"
              onClick={() => setCancelModalOpen(false)}
              data-testid="btn-keep-subscription"
            >
              Keep My Plan
            </Button>
            <Button
              className="flex-1 bg-destructive hover:bg-destructive/90 text-white font-bold"
              onClick={() => { setIsCancelled(true); setCancelModalOpen(false); }}
              data-testid="btn-confirm-cancel"
            >
              Yes, Cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
