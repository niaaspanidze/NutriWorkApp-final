import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "wouter";
import { NutriWorkLogo } from "@/components/NutriWorkLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { SiGoogle } from "react-icons/si";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { motion } from "framer-motion";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

const phoneSchema = z.object({
  phone: z.string().regex(/^[579]\d{8}$/, "Must be a valid 9-digit Georgian number starting with 5, 7, or 9"),
});

const otpSchema = z.object({
  otp: z.string().length(6, "OTP must be 6 digits"),
});

export function Auth() {
  const { login } = useAuth();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phoneNumber, setPhoneNumber] = useState("");

  const phoneForm = useForm<z.infer<typeof phoneSchema>>({
    resolver: zodResolver(phoneSchema),
    defaultValues: {
      phone: "",
    },
  });

  const otpForm = useForm<z.infer<typeof otpSchema>>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  const handleGoogleLogin = () => {
    login({ name: "Nino Beridze" });
    setLocation("/dashboard");
  };

  const onPhoneSubmit = (data: z.infer<typeof phoneSchema>) => {
    setPhoneNumber(data.phone);
    setStep("otp");
  };

  const onOtpSubmit = (data: z.infer<typeof otpSchema>) => {
    // any 6 digits accepted
    login({ name: "User", phone: `+995 ${phoneNumber}` });
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-background p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        <Card className="border-card-border shadow-lg">
          <CardHeader className="text-center space-y-4 pt-8">
            <div className="flex justify-center mb-2">
              <NutriWorkLogo />
            </div>
            <CardTitle className="text-2xl font-bold">Welcome to NutriWork</CardTitle>
            <CardDescription>Sign in or create an account to manage your meals.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {step === "phone" ? (
              <>
                <Button 
                  variant="outline" 
                  className="w-full h-12 text-base font-medium flex items-center justify-center gap-2 hover:bg-muted"
                  onClick={handleGoogleLogin}
                >
                  <SiGoogle className="w-5 h-5 text-[#4285F4]" />
                  Continue with Google
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">or</span>
                  </div>
                </div>

                <Form {...phoneForm}>
                  <form onSubmit={phoneForm.handleSubmit(onPhoneSubmit)} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="flex gap-2">
                        <Select defaultValue="+995" disabled>
                          <SelectTrigger className="w-[100px] bg-muted/50 text-muted-foreground font-medium">
                            <SelectValue placeholder="+995" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="+995">🇬🇪 +995</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormField
                          control={phoneForm.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem className="flex-1">
                              <FormControl>
                                <Input 
                                  placeholder="5XX XXX XXX" 
                                  className="font-medium h-10" 
                                  {...field} 
                                />
                              </FormControl>
                              <FormMessage className="text-xs" />
                            </FormItem>
                          )}
                        />
                      </div>
                    </div>
                    <Button type="submit" className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90 text-primary-foreground">
                      Continue with Phone
                    </Button>
                  </form>
                </Form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="text-center space-y-2">
                  <p className="text-sm text-muted-foreground">We sent a code to <span className="font-medium text-foreground">+995 {phoneNumber}</span></p>
                  <button onClick={() => setStep("phone")} className="text-sm text-primary font-medium hover:underline">
                    Change number
                  </button>
                </div>
                
                <Form {...otpForm}>
                  <form onSubmit={otpForm.handleSubmit(onOtpSubmit)} className="space-y-6">
                    <FormField
                      control={otpForm.control}
                      name="otp"
                      render={({ field }) => (
                        <FormItem className="flex justify-center">
                          <FormControl>
                            <InputOTP maxLength={6} {...field}>
                              <InputOTPGroup className="gap-2">
                                {[0, 1, 2, 3, 4, 5].map((index) => (
                                  <InputOTPSlot key={index} index={index} className="w-12 h-12 text-lg font-bold rounded-md border-border" />
                                ))}
                              </InputOTPGroup>
                            </InputOTP>
                          </FormControl>
                          <FormMessage className="text-center" />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full h-12 text-base font-bold bg-primary hover:bg-primary/90 text-primary-foreground">
                      Verify & Continue
                    </Button>
                  </form>
                </Form>
              </motion.div>
            )}
          </CardContent>
          <CardFooter className="pb-8 justify-center">
            <p className="text-xs text-muted-foreground text-center max-w-[280px]">
              By continuing you agree to our <a href="#" className="underline hover:text-foreground">Terms</a> and <a href="#" className="underline hover:text-foreground">Privacy Policy</a>
            </p>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}
