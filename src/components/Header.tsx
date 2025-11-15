import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-elegant border-b border-border"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("hero")}
            className={cn(
              "text-2xl font-bold cursor-pointer hover:opacity-80 transition-all",
              isScrolled ? "" : "drop-shadow-lg"
            )}
          >
            <span className={cn(
              "font-bold",
              isScrolled ? "text-primary" : "text-white"
            )}>
              Gunagya
            </span>
            <span className={cn(
              "font-bold",
              isScrolled ? "text-accent" : "text-primary-glow"
            )}>
              .in
            </span>
          </button>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("hero")}
              className={cn(
                "hover:text-primary-glow transition-colors font-medium",
                isScrolled ? "text-foreground" : "text-white/90"
              )}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("for-founders")}
              className={cn(
                "hover:text-primary-glow transition-colors font-medium",
                isScrolled ? "text-foreground" : "text-white/90"
              )}
            >
              For Founders
            </button>
            <button
              onClick={() => scrollToSection("for-freelancers")}
              className={cn(
                "hover:text-primary-glow transition-colors font-medium",
                isScrolled ? "text-foreground" : "text-white/90"
              )}
            >
              For Freelancers
            </button>
            <button
              onClick={() => scrollToSection("how-it-works")}
              className={cn(
                "hover:text-primary-glow transition-colors font-medium",
                isScrolled ? "text-foreground" : "text-white/90"
              )}
            >
              How It Works
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className={cn(
                "hover:text-primary-glow transition-colors font-medium",
                isScrolled ? "text-foreground" : "text-white/90"
              )}
            >
              Pricing
            </button>
            <a
              href="/career"
              className={cn(
                "hover:text-primary-glow transition-colors font-medium",
                isScrolled ? "text-foreground" : "text-white/90"
              )}
            >
              Career
            </a>
            <button
              onClick={() => scrollToSection("about")}
              className={cn(
                "hover:text-primary-glow transition-colors font-medium",
                isScrolled ? "text-foreground" : "text-white/90"
              )}
            >
              About Us
            </button>
          </nav>

          {/* Launch Button */}
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 rounded-full shadow-glow"
          >
            Launch
          </Button>
        </div>
      </div>
    </motion.header>
  );
};
