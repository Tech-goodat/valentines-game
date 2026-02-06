"use client";
import React, { useState, useRef } from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { motion, AnimatePresence } from "framer-motion";

interface HeartSliderProps {
  onComplete: () => void;
}

const HeartSlider: React.FC<HeartSliderProps> = ({ onComplete }) => {
  const [showText, setShowText] = useState(true);
  const [showNo, setShowNo] = useState(true);
  const [yesX, setYesX] = useState(0);
  const [showRibbons, setShowRibbons] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const dragThreshold = 180; // pixels for completion

  const containerWidth = containerRef.current?.offsetWidth || 300;
  const heartWidth = 64;

  const handleComplete = () => {
    setShowRibbons(true); // trigger ribbons animation
    onComplete(); // move to next page
  };

  return (
    <div className="flex w-full items-center justify-center mt-6">
      <div
        ref={containerRef}
        className="bg-gradient-to-r from-red-700 to-purple-500 rounded-full w-[300px] h-20 relative flex items-center justify-between px-4"
      >
        {/* Yes Heart on far left */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: containerWidth - heartWidth - 8 }}
          dragElastic={0.2}
          style={{ x: yesX }}
          onDragStart={() => {
            setShowText(false);
            setShowNo(false);
          }}
          onDrag={(e, info) => {
            setYesX(info.point.x);
          }}
          onDragEnd={(e, info) => {
            if (info.offset.x > dragThreshold) {
              // Trigger completion
              setYesX(containerWidth - heartWidth - 8); // lock at far right
              handleComplete();
            } else {
              // Slide back → restore
              setYesX(0);
              setShowText(true);
              setShowNo(true);
            }
          }}
          className="absolute left-2 top-1/2 -translate-y-1/2 cursor-pointer select-none"
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
        >
          <DotLottieReact
            src="https://lottie.host/48b5f443-fbab-44ee-bcd4-ce1af580eaf3/5R0yUPYAS9.lottie"
            loop
            autoplay
            className="w-15 h-15"
          />
        </motion.div>

        {/* Question text centered */}
        <AnimatePresence>
          {showText && (
            <motion.span
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-semibold select-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Be my Valentine
            </motion.span>
          )}
        </AnimatePresence>

        {/* No Heart on far right */}
        <AnimatePresence>
          {showNo && (
            <motion.div
              className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              whileHover={{ scale: 1.3 }}
              onClick={() => setShowNo(false)}
            >
              <DotLottieReact
                src="https://lottie.host/c0f12308-8100-4361-bca3-5b568765faad/6XcnLuYkWJ.lottie"
                loop
                autoplay
                className="w-20 h-"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ribbons/confetti placeholder */}
        <AnimatePresence>
          {showRibbons && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Replace this div with your confetti / ribbon Lottie */}
              <div className="w-full h-full opacity-30 rounded-lg" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default HeartSlider;
