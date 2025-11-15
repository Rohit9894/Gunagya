import { Button } from "@/components/ui/button";
import { InfiniteCarousel } from "./InfiniteCarousel";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export const HowItWorks = () => {
  return (
    <section className="py-24 px-6 bg-background">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              AI Product Squad
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            The Power of Purposeful Building
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At the heart of Gunagya is our innovative AI Product Squad—a suite of intelligent agents 
            designed to democratize product development. This isn't just automation; it's a collaborative 
            intelligence that guides you through every stage.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-semibold text-center mb-8 text-foreground">
            Core AI Agents
          </h3>
          <InfiniteCarousel />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center"
        >
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-elegant">
            See All AI Agents in Action
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
