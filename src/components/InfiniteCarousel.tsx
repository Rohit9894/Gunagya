import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface CarouselItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

const items: CarouselItem[] = [
  {
    id: "1",
    icon: "💡",
    title: "Product Ideation Agent",
    description: "Transform raw ideas into well-defined product strategies with AI-powered insights",
  },
  {
    id: "2",
    icon: "📊",
    title: "Market Research Agent",
    description: "Comprehensive market intelligence and competitor analysis for data-driven decisions",
  },
  {
    id: "3",
    icon: "🚀",
    title: "MVP Builder Agent",
    description: "Accelerate development from concept to functional prototype with unprecedented speed",
  },
  {
    id: "4",
    icon: "🎯",
    title: "Product Squad",
    description: "Your dedicated AI team guiding you through the entire 0-to-1 product lifecycle",
  },
  {
    id: "5",
    icon: "🔍",
    title: "SWOT Analysis",
    description: "Thorough analysis of strengths, weaknesses, opportunities, and market threats",
  },
  {
    id: "6",
    icon: "👥",
    title: "Audience Personas",
    description: "Detailed user profiles with motivations, pain points, and behavioral insights",
  },
];

export const InfiniteCarousel = () => {
  const [isPaused, setIsPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || isPaused) return;

    let animationId: number;
    let scrollPosition = 0;
    const scrollSpeed = 0.5;

    const animate = () => {
      if (!isPaused && scrollContainer) {
        scrollPosition += scrollSpeed;
        
        // Reset scroll position when we've scrolled through all items
        if (scrollPosition >= scrollContainer.scrollWidth / 2) {
          scrollPosition = 0;
        }
        
        scrollContainer.scrollLeft = scrollPosition;
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isPaused]);

  // Duplicate items for seamless loop
  const duplicatedItems = [...items, ...items];

  return (
    <div className="w-full overflow-hidden py-8">
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {duplicatedItems.map((item, index) => (
          <motion.div
            key={`${item.id}-${index}`}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ duration: 0.3 }}
            className={cn(
              "flex-shrink-0 w-80 p-6 rounded-xl bg-card border border-border",
              "hover:shadow-elegant cursor-pointer"
            )}
          >
            <div className="text-5xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold mb-2 text-card-foreground">
              {item.title}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
