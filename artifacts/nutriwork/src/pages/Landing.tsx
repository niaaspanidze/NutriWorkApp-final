import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, Clock, Truck, CheckCircle } from "lucide-react";
import heroBowlSrc from "@/assets/hero-bowl.png";
import mealMonSrc from "@/assets/meal-mon.png";
import mealTueSrc from "@/assets/meal-tue.png";
import mealWedSrc from "@/assets/meal-wed.png";
import mealThuSrc from "@/assets/meal-thu.png";
import mealFriSrc from "@/assets/meal-fri.png";
import { MealCard, MealData } from "@/components/MealCard";
import { PlanCard, PlanData } from "@/components/PlanCard";

const GUEST_MEALS: MealData[] = [
  { id: "1", day: "MON", name: "Mediterranean Grain Bowl", calories: 520, imageSrc: mealMonSrc },
  { id: "2", day: "TUE", name: "Georgian Chicken Salad", calories: 480, imageSrc: mealTueSrc },
  { id: "3", day: "WED", name: "Asian Noodle Bowl with Tofu", calories: 550, imageSrc: mealWedSrc },
  { id: "4", day: "THU", name: "Turkish Red Lentil Soup", calories: 410, imageSrc: mealThuSrc },
  { id: "5", day: "FRI", name: "Italian Quinoa Plate", calories: 490, imageSrc: mealFriSrc },
];

const PLANS: PlanData[] = [
  {
    id: "slim",
    name: "Slim Menu",
    price: 150,
    calories: "400–500 kcal",
    features: [
      "Calorie-controlled meals",
      "High protein, low carb",
      "5 fresh deliveries a week",
      "No added sugars"
    ]
  },
  {
    id: "balance",
    name: "Balance Menu",
    price: 190,
    calories: "600–700 kcal",
    isPopular: true,
    features: [
      "Perfectly balanced macros",
      "Sustained energy for work",
      "5 fresh deliveries a week",
      "Flexible meal swapping"
    ]
  },
  {
    id: "premium",
    name: "Premium Menu",
    price: 250,
    calories: "Chef's Specials",
    features: [
      "Premium imported ingredients",
      "Exclusive chef creations",
      "5 fresh deliveries a week",
      "Priority delivery times"
    ]
  }
];

export function Landing() {
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-background">
          <div className="container mx-auto px-4 md:px-8 max-w-screen-xl">
            <div className="grid md:grid-cols-2 gap-12 items-center min-h-[calc(100vh-4rem)] py-12 md:py-0">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-start z-10"
              >
                <Badge className="bg-secondary/20 text-secondary hover:bg-secondary/30 mb-6 px-4 py-1.5 text-sm font-semibold rounded-full border-none">
                  🌿 Now delivering in Tbilisi
                </Badge>
                <h1 className="text-5xl md:text-7xl font-extrabold text-foreground leading-[1.1] mb-6 tracking-tight">
                  Fresh. Healthy. <br/>
                  <span className="text-primary">Delivered</span> to your desk.
                </h1>
                <p className="text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
                  NutriWork is the premium daily food subscription for office workers who take their health seriously. No more sad desk lunches.
                </p>
                <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4">
                  <Link href="/checkout">
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90 h-14 px-8 text-lg font-bold rounded-full w-full sm:w-auto shadow-lg shadow-primary/20 transition-all hover:scale-105">
                      Order Your First Week
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    className="h-14 px-8 text-lg font-bold rounded-full w-full sm:w-auto border-2 hover:bg-muted"
                    onClick={() => document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })}
                    data-testid="btn-view-menu"
                  >
                    View Menu
                  </Button>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative h-[400px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl shadow-primary/10"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10 mix-blend-overlay"></div>
                <img 
                  src={heroBowlSrc} 
                  alt="Vibrant healthy grain bowl" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Social Proof Banner */}
        <section className="w-full py-8">
          <div className="container mx-auto px-4 max-w-screen-xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-3xl bg-primary px-8 py-8 md:py-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg shadow-primary/25"
            >
              {/* Decorative circles */}
              <div className="absolute -top-8 -left-8 w-36 h-36 rounded-full bg-white/5 pointer-events-none" />
              <div className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full bg-white/5 pointer-events-none" />

              {/* Left: icon + text */}
              <div className="flex items-center gap-4 z-10">
                <div className="shrink-0 w-12 h-12 rounded-full bg-white/15 flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <p className="text-white font-medium text-base md:text-lg leading-snug max-w-xl">
                  The NutriWork team is still small. We only serve{" "}
                  <span className="font-extrabold">50 office employees</span> daily in Tbilisi to ensure unmatched quality.
                </p>
              </div>

              {/* Right: CTA button */}
              <Link href="/auth" className="shrink-0 z-10">
                <Button
                  data-testid="btn-join-us-now"
                  className="bg-white text-primary hover:bg-white/90 font-bold px-7 h-11 rounded-full shadow-md transition-all hover:scale-105 whitespace-nowrap"
                >
                  Join Us Now <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 max-w-screen-xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How NutriWork Works</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Simple, reliable, and ridiculously fresh. Set it up once and enjoy great food every workday.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-card p-8 rounded-3xl border border-card-border shadow-sm text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Leaf className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">1. Choose Your Plan</h3>
                <p className="text-muted-foreground">Pick between SlimMenu, BalanceMenu, or Premium based on your health goals.</p>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-card p-8 rounded-3xl border border-card-border shadow-sm text-center"
              >
                <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-3">2. We Prep It Fresh</h3>
                <p className="text-muted-foreground">Our chefs arrive early to cook your meal from scratch every single morning.</p>
              </motion.div>

              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-card p-8 rounded-3xl border border-card-border shadow-sm text-center"
              >
                <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
                  <Truck className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3">3. Delivered to Your Desk</h3>
                <p className="text-muted-foreground">Reliable delivery directly to your Tbilisi office between 10:00 and 18:00, Mon-Fri.</p>
              </motion.div>
            </div>

            {/* Cancel anytime banner */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-12 flex items-center justify-center gap-3 bg-primary/8 border border-primary/20 rounded-2xl py-4 px-6"
            >
              <span className="text-2xl">🔓</span>
              <p className="text-foreground font-semibold text-lg">
                You can <span className="text-primary">cancel anytime</span> — no lock-in, no questions asked.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Menu Preview */}
        <section id="menu" className="py-24 bg-muted/50 border-y border-border">
          <div className="container mx-auto px-4 max-w-screen-xl">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">This Week's Menu</h2>
                <p className="text-lg text-muted-foreground max-w-2xl">A sneak peek at what we're cooking. Sign in to customize your daily choices.</p>
              </div>
              <Link href="/auth">
                <Button variant="outline" className="font-semibold group">
                  Sign in to customize <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-12">
              {GUEST_MEALS.map((meal, index) => (
                <motion.div
                  key={meal.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <MealCard meal={meal} isGuest />
                </motion.div>
              ))}
            </div>
            
            <div className="text-center">
              <Link href="/checkout">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-10 h-14 text-lg font-bold rounded-full shadow-lg shadow-primary/20">
                  Start Your Subscription
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24 bg-background">
          <div className="container mx-auto px-4 max-w-screen-xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Transparent Pricing</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">One flat weekly fee. No hidden delivery charges. Cancel anytime.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {PLANS.map((plan, index) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <PlanCard 
                    plan={plan} 
                    onSelect={() => window.location.href = `/checkout?plan=${plan.id}`} 
                    buttonText="Choose Plan"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-24 bg-card border-t border-border">
          <div className="container mx-auto px-4 max-w-screen-xl">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-8">We Believe in Real Food</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                NutriWork started when our founders got tired of relying on heavy fast-food deliveries during long office hours in Tbilisi. We wanted food that made us feel energetic, not sluggish.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-12">
                Today, our small dedicated team of chefs sources the best local ingredients from Georgian markets every morning to prepare vibrant, nutrient-dense meals. We intentionally cap our daily deliveries to maintain our boutique quality.
              </p>
              <div className="inline-flex items-center gap-3 bg-muted px-6 py-3 rounded-full text-foreground font-medium">
                <span className="text-2xl">🇬🇪</span> Proudly based in Tbilisi
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
