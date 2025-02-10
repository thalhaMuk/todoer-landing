"use client";

import { motion } from "framer-motion";
import { ArrowDown, FileText, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRequestPitchDeck } from "@/hooks/use-request-pitch-deck";
import { useScheduleCall } from "@/hooks/use-schedule-call";

export function Hero() {
  const { openPitchDeck } = useRequestPitchDeck();

  return (
    <section id="hero" className="section flex items-center justify-center relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-4xl px-4"
      >
        <h1 className="text-6xl font-bold mb-6">
          Transform Your Tasks into{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500">
            Achievements
          </span>
        </h1>
        <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
          Todoer revolutionizes task management with AI-powered insights, seamless collaboration,
          and intelligent prioritization.
        </p>
        <div className="flex items-center justify-center space-x-6">
          <Button
            onClick={openPitchDeck}
            variant="default"
            size="lg"
            className="bg-white text-black hover:bg-gray-100"
          >
            <FileText className="h-5 w-5 mr-2" />
            Explore Pitch Deck
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white/10"
          >
            <a href="#intro">
              <Rocket className="h-5 w-5 mr-2" />
              Explore Todoer
            </a>
          </Button>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10"
      >
        <ArrowDown className="h-8 w-8 animate-bounce" />
      </motion.div>
    </section>
  );
}