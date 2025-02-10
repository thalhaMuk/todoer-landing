"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type FAQCategory = "general" | "ai" | "pricing" | "integration";

const FAQ_DATA: Record<FAQCategory, Array<{ q: string; a: string }>> = {
  general: [
    {
      q: "What makes Todoer different?",
      a: "Todoer combines AI-powered insights with intuitive task management to provide a unique productivity solution.",
    },
    {
      q: "Is there a free trial?",
      a: "Yes, we offer a 14-day free trial with full access to all features.",
    },
  ],
  ai: [
    {
      q: "How does the AI prioritization work?",
      a: "Our AI analyzes task patterns, deadlines, and team capacity to suggest optimal task prioritization.",
    },
    {
      q: "Is the AI constantly learning?",
      a: "Yes, our AI models continuously adapt to your team's workflow and patterns to provide better suggestions over time.",
    },
  ],
  pricing: [
    {
      q: "What are the pricing tiers?",
      a: "We offer flexible pricing tiers starting from $10/user/month for small teams up to enterprise solutions.",
    },
    {
      q: "Do you offer educational discounts?",
      a: "Yes, we provide special pricing for educational institutions and non-profit organizations.",
    },
  ],
  integration: [
    {
      q: "Can I integrate with other tools?",
      a: "Yes! Todoer supports integration with popular tools like Slack, Jira, and GitHub.",
    },
    {
      q: "Is there an API available?",
      a: "Yes, we provide a comprehensive REST API for custom integrations and automation.",
    },
  ],
};

export function FAQ() {
  const [activeCategory, setActiveCategory] = useState<FAQCategory>("general");

  return (
    <section id="faq" className="section flex items-center justify-center bg-black/50">
      <div className="max-w-4xl px-4">
        <h2 className="text-4xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
        
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {(Object.keys(FAQ_DATA) as FAQCategory[]).map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              className="capitalize"
            >
              {category}
            </Button>
          ))}
        </div>

        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-4"
        >
          <Accordion type="single" collapsible className="w-full">
            {FAQ_DATA[activeCategory].map((faq, index) => (
              <AccordionItem
                key={faq.q}
                value={`item-${index}`}
                className="bg-black/30 rounded-lg mb-4 px-6"
              >
                <AccordionTrigger className="text-xl font-semibold hover:text-blue-400 transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-300">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}