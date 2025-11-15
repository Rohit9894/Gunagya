import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, Briefcase, Users, Award } from "lucide-react";
import { motion } from "framer-motion";

export const ForFreelancers = () => {
  const benefits = [
    {
      icon: Brain,
      title: "Upskill with AI-Powered Tools",
      description: "Access advanced resources and agents to enhance your expertise and productivity.",
    },
    {
      icon: Briefcase,
      title: "Discover Curated Opportunities",
      description: "Connect with meaningful projects that align with your skills and values.",
    },
    {
      icon: Users,
      title: "Join a Thriving Global Community",
      description: "Collaborate, learn, and grow alongside like-minded professionals.",
    },
    {
      icon: Award,
      title: "Build Your Portfolio with Impact",
      description: "Work on projects that make a real difference, from Bharat for the world.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-24 px-6 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Elevate Your Craft
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Empowering Freelancers with Purposeful Opportunities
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
                <Card className="p-6 hover:shadow-elegant transition-all duration-300 border-border bg-card h-full"
                >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-accent/10">
                    <Icon className="w-6 h-6 text-accent" />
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
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-card rounded-2xl p-8 border border-border shadow-elegant"
        >
          <p className="text-lg text-card-foreground leading-relaxed mb-8">
            Gunagya is more than a platform; it's a community built for freelancers who seek to do more 
            than just work—they seek to build with purpose. Enhance your skills with our cutting-edge AI tools, 
            find fulfilling opportunities, and connect with a network dedicated to creating impactful digital 
            products. Your next significant project starts here.
          </p>
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            Find Purposeful Opportunities
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
