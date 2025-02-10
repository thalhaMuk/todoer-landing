"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Rocket, Calendar, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useScheduleCall } from "@/hooks/use-schedule-call";
import { useRequestPitchDeck } from "@/hooks/use-request-pitch-deck";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/ui/loading";

export function Navbar() {
  const { scrollY } = useScroll();
  const [activeSection, setActiveSection] = useState("hero");
  const [isScrolled, setIsScrolled] = useState(false);
  const { openScheduleCall } = useScheduleCall();
  const { openPitchDeck } = useRequestPitchDeck();
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleLogoClick = () => {
    setClickCount((prev) => prev + 1);
    if (clickCount === 4) {
      setShowEasterEgg(true);
      setClickCount(0);
    }
  };

  const opacity = useTransform(scrollY, [0, 100], [0, 1]);
  const sections = ["intro", "roadmap", "faq"];

  useEffect(() => {
    const handleScroll = () => {
      const position = window.scrollY;
      setIsScrolled(position > 100);

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getNextSection = () => {
    const currentIndex = sections.indexOf(activeSection);
    return sections[currentIndex + 1] || sections[0];
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      style={{
        backgroundColor: useTransform(
          scrollY,
          [0, 100],
          ["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 0.8)"]
        ),
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <Link href="#hero">
            <Rocket className="h-8 w-8 text-white hover:text-gray-300 transition-colors" />
          </Link>
          {isScrolled && (
            <motion.a
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              href={`#${getNextSection()}`}
              className="flex items-center space-x-2 text-white hover:text-gray-300 transition-colors"
            >
              <span>Next: {getNextSection().charAt(0).toUpperCase() + getNextSection().slice(1)}</span>
              <ChevronRight className="h-4 w-4" />
            </motion.a>
          )}
        </div>

        <div className="flex items-center space-x-6">
          {!isScrolled && (
            <>
              <Link href="#intro" className="text-white hover:text-gray-300 transition-colors">
                Intro
              </Link>
              <Link href="#roadmap" className="text-white hover:text-gray-300 transition-colors">
                Roadmap
              </Link>
              <Link href="#faq" className="text-white hover:text-gray-300 transition-colors">
                FAQ
              </Link>
            </>
          )}
          {isScrolled && (
            <Button
              onClick={openPitchDeck}
              className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-900 transition-colors"
            >
              Request Pitch Deck
            </Button>
          )}
          <Button
            onClick={openScheduleCall}
            className="px-4 py-2 bg-white text-black rounded-lg hover:bg-gray-100 transition-colors flex items-center space-x-2"
          >
            <Calendar className="h-4 w-4" />
            <span>Schedule a Call</span>
          </Button>
        </div>
      </div>
      {showEasterEgg && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={() => setShowEasterEgg(false)}
        >
          <motion.div
            className="bg-white p-8 rounded-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="triangle-game">
              <div className="flex gap-4 mb-4">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="cursor-pointer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Loading size="sm" />
                  </motion.div>
                ))}
              </div>
              <p className="text-center text-sm text-gray-600">
                Click the triangles to create a melody!
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.nav>
  );
}

export default Navbar;