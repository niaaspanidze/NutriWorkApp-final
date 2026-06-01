import { Link, useLocation } from "wouter";
import { NutriWorkLogo } from "./NutriWorkLogo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [location, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    if (location !== "/") {
      window.location.href = `/#${id}`;
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 max-w-screen-xl items-center justify-between px-4 md:px-8 mx-auto">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <NutriWorkLogo />
        </Link>
        <div className="hidden md:flex flex-1 items-center justify-between">
          <nav className="flex items-center space-x-6 text-sm font-medium text-foreground/80">
            <button onClick={() => scrollToSection("menu")} className="transition-colors hover:text-foreground">Menu</button>
            <button onClick={() => scrollToSection("pricing")} className="transition-colors hover:text-foreground">Pricing</button>
            <button onClick={() => scrollToSection("about")} className="transition-colors hover:text-foreground">About Us</button>
          </nav>
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link href="/dashboard">
                  <Button variant="ghost" className="font-medium">Dashboard</Button>
                </Link>
                <Button onClick={handleLogout} variant="outline" className="text-destructive hover:text-destructive hover:bg-destructive/10" data-testid="btn-logout">Log out</Button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/auth">
                  <Button variant="outline" className="font-medium px-5" data-testid="btn-sign-in">Sign In</Button>
                </Link>
                <Link href="/auth">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-medium px-5" data-testid="btn-sign-up">Sign Up</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-background border-b border-border/40 p-4 shadow-lg flex flex-col space-y-4">
          <button onClick={() => scrollToSection("menu")} className="text-left py-2 font-medium text-foreground/80 hover:text-foreground">Menu</button>
          <button onClick={() => scrollToSection("pricing")} className="text-left py-2 font-medium text-foreground/80 hover:text-foreground">Pricing</button>
          <button onClick={() => scrollToSection("about")} className="text-left py-2 font-medium text-foreground/80 hover:text-foreground">About Us</button>
          <div className="pt-4 border-t border-border/40 flex flex-col space-y-2">
            {user ? (
              <>
                <Link href="/dashboard">
                  <Button className="w-full justify-start" variant="ghost">Dashboard</Button>
                </Link>
                <Button onClick={handleLogout} variant="outline" className="w-full text-destructive" data-testid="btn-logout-mobile">Log out</Button>
              </>
            ) : (
              <>
                <Link href="/auth">
                  <Button variant="outline" className="w-full" data-testid="btn-sign-in-mobile">Sign In</Button>
                </Link>
                <Link href="/auth">
                  <Button className="w-full bg-primary text-primary-foreground" data-testid="btn-sign-up-mobile">Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
