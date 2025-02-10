"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useInView } from "react-intersection-observer";

export function Intro() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      ref={ref}
      id="intro"
      className="section flex items-center justify-center bg-black/50"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="max-w-6xl px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
      >
        <div>
          <h2 className="text-4xl font-bold mb-6">Why Choose Todoer?</h2>
          <div className="space-y-6">
            {[
              {
                title: "AI-Powered Insights",
                description: "Let our AI analyze your tasks and provide smart suggestions for better productivity.",
                color: "text-blue-500",
              },
              {
                title: "Seamless Collaboration",
                description: "Work together effortlessly with real-time updates and smart task delegation.",
                color: "text-purple-500",
              },
              {
                title: "Intelligent Prioritization",
                description: "Never miss important deadlines with our smart priority system.",
                color: "text-green-500",
              },
            ].map((feature) => (
              <div key={feature.title}>
                <h3 className="text-xl font-semibold mb-2 flex items-center">
                  <ChevronRight className={`h-5 w-5 mr-2 ${feature.color}`} />
                  {feature.title}
                </h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="w-full aspect-square bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full absolute animate-pulse" />
          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80"
            alt="Todoer Dashboard"
            className="rounded-lg shadow-2xl relative z-10"
          />
        </div>
      </motion.div>
    </section>
  );
}