import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  onLoadingComplete: () => void;
}

export const StartupLoader: React.FC<LoaderProps> = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(onLoadingComplete, 800);
          }, 500);
          return 100;
        }

        // Smooth, realistic loading progression
        if (prev < 30) return prev + Math.random() * 8 + 2;
        if (prev < 60) return prev + Math.random() * 5 + 1;
        if (prev < 90) return prev + Math.random() * 3 + 1;
        if (prev < 97) return prev + Math.random() * 2;
        return prev + 0.5;
      });
    }, 80);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 bg-black text-white overflow-hidden"
        >
          {/* Background Pattern */}
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          />

          {/* Loader Content */}
          <div className="relative z-10 flex flex-col justify-center min-h-screen px-8 md:px-16">
            {/* Main Loading Text - Premium Typography */}
            <div className="space-y-4 md:space-y-6">
              {/* First Line */}
              <motion.div
                className="flex items-baseline space-x-4 md:space-x-8"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="flex items-baseline space-x-2 md:space-x-4">
                  <motion.h5
                    className="text-3xl md:text-4xl font-plain-light tracking-wider"
                    key={Math.floor(progress / 10)}
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {Math.floor(progress).toString().padStart(2, "0")}
                  </motion.h5>
                  <h6 className="text-lg md:text-xl text-gray-400 font-plain-light">
                    - 100
                  </h6>
                </div>
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-plain-light tracking-tight">
                  Crafting
                </h1>
              </motion.div>

              {/* Second Line */}
              <motion.div
                className="pl-8 md:pl-16"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-plain-light tracking-tight">
                  Digital Excellence
                </h1>
              </motion.div>

              {/* Third Line */}
              <motion.div
                className="flex items-baseline space-x-4 md:space-x-6"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-plain-light tracking-tight">
                  with passion
                </h1>
                <motion.h2
                  className="text-4xl md:text-6xl lg:text-7xl text-blue-400 font-silk-light"
                  animate={{
                    opacity: [0.5, 1, 0.5],
                    scale: [0.98, 1.02, 0.98],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  & precision
                </motion.h2>
              </motion.div>
            </div>

            {/* Progress Bar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="mt-16 md:mt-24"
            >
              <div className="w-full max-w-2xl">
                <div className="h-px bg-gray-800 relative overflow-hidden">
                  <motion.div
                    className="absolute left-0 top-0 h-full bg-white"
                    style={{ width: `${progress}%` }}
                    transition={{ duration: 0.1, ease: "easeOut" }}
                  />
                </div>

                {/* Progress Labels */}
                <div className="flex justify-between mt-4 text-sm text-gray-400 font-plain-light tracking-wider">
                  <span>LOADING</span>
                  <motion.span
                    key={Math.floor(progress / 5)}
                    initial={{ opacity: 0.7 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {Math.floor(progress)}%
                  </motion.span>
                </div>
              </div>
            </motion.div>

            {/* Bottom Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="absolute bottom-8 left-8 md:left-16 right-8 md:right-16"
            >
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-sm text-gray-400 font-plain tracking-wider uppercase mb-2">
                    Mayank Pandey
                  </p>
                  <p className="text-xs text-gray-500 font-silk-light">
                    AI/ML Developer & Software Engineer
                  </p>
                </div>

                <motion.div
                  animate={{
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="text-right"
                >
                  <p className="text-xs text-gray-500 font-silk-light tracking-wider">
                    Creating something extraordinary...
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* Subtle Corner Accent */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 2 }}
              className="absolute top-8 right-8 md:top-16 md:right-16"
            >
              <div className="w-1 h-1 bg-blue-400 rounded-full">
                <motion.div
                  className="w-full h-full bg-blue-400 rounded-full"
                  animate={{
                    scale: [1, 2, 1],
                    opacity: [1, 0.3, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StartupLoader;
