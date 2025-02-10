"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

const PHASES = [
  {
    phase: "Phase 1",
    title: "Foundation",
    items: ["Core task management", "User authentication", "Basic collaboration"],
    status: "Completed",
  },
  {
    phase: "Phase 2",
    title: "Intelligence",
    items: ["AI task analysis", "Smart suggestions", "Advanced analytics"],
    status: "In Progress",
  },
  {
    phase: "Phase 3",
    title: "Integration",
    items: ["Third-party apps", "API access", "Custom workflows"],
    status: "Upcoming",
  },
] as const;

export function Roadmap() {
  return (
    <section id="roadmap" className="section flex items-center justify-center">
      <div className="max-w-6xl px-4">
        <h2 className="text-4xl font-bold mb-12 text-center">Our Roadmap</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PHASES.map((phase, index) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="bg-black/50 p-6 rounded-lg"
            >
              <div className="text-sm text-blue-400 mb-2">{phase.phase}</div>
              <h3 className="text-2xl font-bold mb-4">{phase.title}</h3>
              <ul className="space-y-3 mb-6">
                {phase.items.map((item) => (
                  <li key={item} className="flex items-center">
                    <ChevronRight className="h-4 w-4 mr-2 text-gray-400" />
                    <span className="text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="text-sm text-gray-400">{phase.status}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}