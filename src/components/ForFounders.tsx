import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Zap, TrendingUp, Target, Code } from "lucide-react";
import { motion } from "framer-motion";

export const ForFounders = () => {
  const benefits = [
    {
      icon: Zap,
      title: "Rapid Prototyping & Development",
      description: "Accelerate your product journey with AI-driven insights and development support.",
    },
    {
      icon: TrendingUp,
      title: "Strategic Guidance, On-Demand",
      description: "Leverage intelligent agents for market research, ideation, and product strategy.",
    },
    {
      icon: Target,
      title: "Go-to-Market Confidence",
      description: "Build purposeful products that resonate and achieve real-world impact.",
    },
    {
      icon: Code,
      title: "No Tech Background? No Problem",
      description: "Our AI-powered platform simplifies the complexities of product creation.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-24 px-6 bg-background">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Transform Your Vision into Reality
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Gunagya's Product Squad
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 gap-6 mb-12"
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div key={index} variants={itemVariants}>
                <Card className="p-6 hover:shadow-elegant transition-all duration-300 border-border bg-gradient-card h-full"
                >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2 text-card-foreground">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </Card>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-card rounded-2xl p-8 border border-border shadow-elegant"
        >
          <p className="text-lg text-card-foreground leading-relaxed mb-8">
            For ambitious founders without traditional tech backgrounds, Gunagya's Product Squad is your 
            dedicated partner in innovation. We equip you with the AI-powered tools and expert guidance to 
            go from a nascent idea to a fully realized, impactful digital product. Focus on your vision; 
            we'll handle the build, ensuring every step is driven by purpose.
          </p>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Discover Your Product Squad
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
