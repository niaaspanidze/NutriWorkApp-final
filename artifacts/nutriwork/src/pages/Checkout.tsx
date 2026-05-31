import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { PlanCard, PlanData } from "@/components/PlanCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronRight, CreditCard, Landmark, Banknote } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const PLANS: PlanData[] = [
  {
    id: "slim",
    name: "Slim Menu",
    price: 150,
    calories: "400–500 kcal",
    features: ["Calorie-controlled meals", "High protein, low carb", "5 fresh deliveries a week", "No added sugars"]
  },
  {
    id: "balance",
    name: "Balance Menu",
    price: 190,
    calories: "600–700 kcal",
    isPopular: true,
    features: ["Perfectly balanced macros", "Sustained energy for work", "5 fresh deliveries a week", "Flexible meal swapping"]
  },
  {
    id: "premium",
    name: "Premium Menu",
    price: 250,
    calories: "Chef's Specials",
    features: ["Premium imported ingredients", "Exclusive chef creations", "5 fresh deliveries a week", "Priority delivery times"]
  }
];

const addressSchema = z.object({
  address: z.string().min(5, "Address is required"),
  details: z.string().optional(),
  city: z.string().min(1, "City is required"),
  neighborhood: z.string().min(1, "Neighborhood is required"),
});

const TIMES = ["10:00", "10:30", "11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00"];

export function Checkout() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  
  const searchParams = new URLSearchParams(window.location.search);
  const initialPlan = searchParams.get("plan") || "balance";

  const [step, setStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState<string>(initialPlan);
  const [deliveryData, setDeliveryData] = useState<z.infer<typeof addressSchema> | null>(null);
  const [selectedTime, setSelectedTime] = useState<string>("12:30");
  const [paymentMethod, setPaymentMethod] = useState<"card" | "transfer" | "cash">("card");
  const [isSuccess, setIsSuccess] = useState(false);

  const addressForm = useForm<z.infer<typeof addressSchema>>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      address: "",
      details: "",
      city: "Tbilisi",
      neighborhood: "",
    },
  });

  const onAddressSubmit = (data: z.infer<typeof addressSchema>) => {
    setDeliveryData(data);
    setStep(3);
  };

  const handleConfirmOrder = () => {
    setIsSuccess(true);
    setTimeout(() => {
      setLocation("/dashboard");
    }, 2000);
  };

  const planDetails = PLANS.find(p => p.id === selectedPlan);

  const slideVariants = {
    initial: { x: 50, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: -50, opacity: 0 },
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-muted/30">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container max-w-4xl mx-auto px-4">
          
          {/* Progress Indicator */}
          {!isSuccess && (
            <div className="mb-12">
              <div className="flex items-center justify-between relative">
                <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-border rounded-full -z-10"></div>
                <div 
                  className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary rounded-full transition-all duration-500 ease-out -z-10" 
                  style={{ width: `${((step - 1) / 3) * 100}%` }}
                ></div>
                
                {[1, 2, 3, 4].map((s) => (
                  <div key={s} className="flex flex-col items-center gap-2 bg-muted/30 pb-2">
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors shadow-sm",
                      s < step ? "bg-primary text-primary-foreground" : 
                      s === step ? "bg-primary ring-4 ring-primary/20 text-primary-foreground" : 
                      "bg-card text-muted-foreground border border-border"
                    )}>
                      {s < step ? <CheckCircle2 className="w-5 h-5" /> : s}
                    </div>
                    <span className={cn(
                      "text-xs font-semibold uppercase tracking-wider hidden sm:block",
                      s <= step ? "text-primary" : "text-muted-foreground"
                    )}>
                      {s === 1 && "Plan"}
                      {s === 2 && "Delivery"}
                      {s === 3 && "Time"}
                      {s === 4 && "Confirm"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-24"
              >
                <div className="w-24 h-24 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Order Confirmed!</h2>
                <p className="text-muted-foreground text-lg mb-8">Redirecting you to your dashboard...</p>
              </motion.div>
            ) : (
              <motion.div
                key={`step-${step}`}
                variants={slideVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                {/* Step 1: Choose Plan */}
                {step === 1 && (
                  <div>
                    <div className="text-center mb-8">
                      <h2 className="text-3xl font-bold text-foreground mb-2">Choose Your Plan</h2>
                      <p className="text-muted-foreground">Select the menu that fits your lifestyle.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                      {PLANS.map((plan) => (
                        <div key={plan.id} onClick={() => setSelectedPlan(plan.id)} className="cursor-pointer">
                          <PlanCard 
                            plan={plan} 
                            isSelected={selectedPlan === plan.id} 
                            buttonText={selectedPlan === plan.id ? "Selected" : "Select"} 
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-end">
                      <Button size="lg" onClick={() => setStep(2)} className="bg-primary hover:bg-primary/90 text-lg px-8 h-14 rounded-full shadow-md">
                        Next Step <ChevronRight className="ml-2 w-5 h-5" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 2: Delivery Details */}
                {step === 2 && (
                  <Card className="border-card-border shadow-sm p-6 md:p-8">
                    <div className="mb-8">
                      <h2 className="text-2xl font-bold text-foreground mb-2">Delivery Details</h2>
                      <p className="text-muted-foreground">Where should we deliver your meals?</p>
                    </div>
                    <Form {...addressForm}>
                      <form onSubmit={addressForm.handleSubmit(onAddressSubmit)} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <FormField
                            control={addressForm.control}
                            name="city"
                            render={({ field }) => (
                              <FormItem>
                                <Label>City</Label>
                                <Select onValueChange={field.onChange} defaultValue={field.value} disabled>
                                  <FormControl>
                                    <SelectTrigger className="h-12 bg-muted/50 font-medium">
                                      <SelectValue placeholder="Select city" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="Tbilisi">Tbilisi</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={addressForm.control}
                            name="neighborhood"
                            render={({ field }) => (
                              <FormItem>
                                <Label>Neighborhood</Label>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl>
                                    <SelectTrigger className="h-12">
                                      <SelectValue placeholder="Select neighborhood" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="Vake">Vake</SelectItem>
                                    <SelectItem value="Saburtalo">Saburtalo</SelectItem>
                                    <SelectItem value="Didube">Didube</SelectItem>
                                    <SelectItem value="Isani">Isani</SelectItem>
                                    <SelectItem value="Gldani">Gldani</SelectItem>
                                    <SelectItem value="Vera">Vake</SelectItem>
                                    <SelectItem value="Mtatsminda">Mtatsminda</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={addressForm.control}
                          name="address"
                          render={({ field }) => (
                            <FormItem>
                              <Label>Office Address</Label>
                              <FormControl>
                                <Input placeholder="e.g. 71 Vazha-Pshavela Ave" className="h-12" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={addressForm.control}
                          name="details"
                          render={({ field }) => (
                            <FormItem>
                              <Label>Building / Floor / Office Number (Optional)</Label>
                              <FormControl>
                                <Input placeholder="e.g. Block B, 4th Floor, Room 402" className="h-12" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="flex justify-between pt-6 border-t border-border mt-8">
                          <Button type="button" variant="outline" size="lg" onClick={() => setStep(1)} className="h-12 px-6">
                            Back
                          </Button>
                          <Button type="submit" size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 h-12 rounded-full shadow-md">
                            Next Step <ChevronRight className="ml-2 w-5 h-5" />
                          </Button>
                        </div>
                      </form>
                    </Form>
                  </Card>
                )}

                {/* Step 3: Delivery Time */}
                {step === 3 && (
                  <Card className="border-card-border shadow-sm p-6 md:p-8">
                    <div className="mb-8 text-center">
                      <h2 className="text-2xl font-bold text-foreground mb-2">Preferred Delivery Time</h2>
                      <p className="text-muted-foreground">Select your default daily delivery window.</p>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 mb-12">
                      {TIMES.map((time) => (
                        <button
                          key={time}
                          onClick={() => setSelectedTime(time)}
                          className={cn(
                            "py-3 px-4 rounded-xl font-bold text-sm sm:text-base transition-all duration-200 border-2",
                            selectedTime === time 
                              ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-105" 
                              : "border-border bg-card text-foreground hover:border-primary/50 hover:bg-primary/5"
                          )}
                        >
                          {time}
                        </button>
                      ))}
                    </div>

                    <div className="flex justify-between pt-6 border-t border-border">
                      <Button type="button" variant="outline" size="lg" onClick={() => setStep(2)} className="h-12 px-6">
                        Back
                      </Button>
                      <Button type="button" size="lg" onClick={() => {
                        if (!user) {
                          // Note: In a real app we'd redirect to auth and return here.
                          // For mockup, we'll just allow it if they proceed.
                        }
                        setStep(4)
                      }} className="bg-primary hover:bg-primary/90 text-lg px-8 h-12 rounded-full shadow-md">
                        Review Order <ChevronRight className="ml-2 w-5 h-5" />
                      </Button>
                    </div>
                  </Card>
                )}

                {/* Step 4: Review & Confirm */}
                {step === 4 && (
                  <div className="grid md:grid-cols-5 gap-8">
                    <div className="md:col-span-3 space-y-6">
                      <h2 className="text-2xl font-bold text-foreground mb-6">Payment Method</h2>
                      
                      <div className="space-y-4">
                        <label 
                          className={cn(
                            "flex items-start gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all",
                            paymentMethod === "card" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                          )}
                        >
                          <div className="mt-0.5">
                            <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center", paymentMethod === "card" ? "border-primary" : "border-muted-foreground")}>
                              {paymentMethod === "card" && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <CreditCard className="w-5 h-5 text-foreground" />
                              <span className="font-bold text-foreground">Credit / Debit Card</span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-4">Pay securely with your card.</p>
                            
                            {paymentMethod === "card" && (
                              <div className="space-y-4 pt-4 border-t border-border/50">
                                <Input placeholder="Card Number" className="h-11 font-mono" />
                                <div className="grid grid-cols-2 gap-4">
                                  <Input placeholder="MM/YY" className="h-11 font-mono" />
                                  <Input placeholder="CVV" className="h-11 font-mono" />
                                </div>
                              </div>
                            )}
                          </div>
                        </label>

                        <label 
                          className={cn(
                            "flex items-start gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all",
                            paymentMethod === "transfer" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                          )}
                          onClick={() => setPaymentMethod("transfer")}
                        >
                          <div className="mt-0.5">
                            <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center", paymentMethod === "transfer" ? "border-primary" : "border-muted-foreground")}>
                              {paymentMethod === "transfer" && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Landmark className="w-5 h-5 text-foreground" />
                              <span className="font-bold text-foreground">Bank Transfer</span>
                            </div>
                            <p className="text-sm text-muted-foreground">Transfer directly to our TBC or Bank of Georgia account.</p>
                          </div>
                        </label>

                        <label 
                          className={cn(
                            "flex items-start gap-4 p-5 rounded-2xl border-2 cursor-pointer transition-all",
                            paymentMethod === "cash" ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                          )}
                          onClick={() => setPaymentMethod("cash")}
                        >
                          <div className="mt-0.5">
                            <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center", paymentMethod === "cash" ? "border-primary" : "border-muted-foreground")}>
                              {paymentMethod === "cash" && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                            </div>
                          </div>
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Banknote className="w-5 h-5 text-foreground" />
                              <span className="font-bold text-foreground">Cash on Delivery</span>
                            </div>
                            <p className="text-sm text-muted-foreground">Pay the courier on your first delivery.</p>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <Card className="border-card-border shadow-md sticky top-24">
                        <CardContent className="p-6">
                          <h3 className="font-bold text-lg mb-4">Order Summary</h3>
                          
                          <div className="space-y-4 mb-6 text-sm">
                            <div className="flex justify-between items-start">
                              <span className="text-muted-foreground">Plan</span>
                              <span className="font-semibold text-right">{planDetails?.name}</span>
                            </div>
                            <div className="flex justify-between items-start">
                              <span className="text-muted-foreground">Time</span>
                              <span className="font-semibold text-right">{selectedTime}</span>
                            </div>
                            <div className="flex justify-between items-start">
                              <span className="text-muted-foreground">Address</span>
                              <span className="font-semibold text-right max-w-[150px]">
                                {deliveryData?.address}, {deliveryData?.neighborhood}
                              </span>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-border mb-6">
                            <div className="flex justify-between items-end">
                              <span className="font-bold text-foreground">Total / Week</span>
                              <div className="text-right">
                                <span className="text-2xl font-extrabold text-foreground">{planDetails?.price}</span>
                                <span className="text-muted-foreground font-medium ml-1">GEL</span>
                              </div>
                            </div>
                          </div>

                          <Button 
                            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-14 text-lg rounded-xl shadow-lg shadow-primary/20"
                            onClick={handleConfirmOrder}
                          >
                            Confirm Order
                          </Button>
                          <Button 
                            variant="ghost" 
                            className="w-full mt-2"
                            onClick={() => setStep(3)}
                          >
                            Back
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <Footer />
    </div>
  );
}
