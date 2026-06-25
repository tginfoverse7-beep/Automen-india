import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';

export default function PremiumLoadingScreen() {
  const { loading: authLoading } = useAuth();
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate initial data loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          return prev; // Hold at 90% until auth loads
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!authLoading) {
      setProgress(100);
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 500); // Wait for the bar to reach 100% and then fade out
      return () => clearTimeout(timer);
    }
  }, [authLoading]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Subtle moving background pattern - White theme */}
          <div className="absolute inset-0 opacity-30 pointer-events-none">
            <motion.div 
              animate={{ 
                backgroundPosition: ['0% 0%', '100% 100%']
              }}
              transition={{ 
                repeat: Infinity,
                duration: 20,
                ease: "linear"
              }}
              className="w-full h-full"
              style={{
                backgroundImage: 'radial-gradient(circle at center, rgba(234, 179, 8, 0.08) 0%, transparent 50%), linear-gradient(rgba(234, 179, 8, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(234, 179, 8, 0.03) 1px, transparent 1px)',
                backgroundSize: '100% 100%, 40px 40px, 40px 40px',
              }}
            />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Logo with Glow */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative mb-8"
            >
              {/* Ambient Pulse Glow */}
              <motion.div
                animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-yellow-400 rounded-full blur-3xl opacity-30"
              />
              <div className="flex items-center text-4xl sm:text-6xl font-black tracking-tight text-gray-900 relative z-10 drop-shadow-sm">
                <svg viewBox="0 0 44 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 sm:w-16 h-auto mr-2 sm:mr-3 mt-1 sm:mt-1.5">
                  <g transform="skewX(-20)">
                    <rect x="10" y="0" width="30" height="6" fill="#FFC000"/>
                    <rect x="10" y="9" width="30" height="6" fill="#FFC000"/>
                    <rect x="10" y="18" width="30" height="6" fill="#FFC000"/>
                  </g>
                </svg>
                Automen
              </div>
            </motion.div>

            {/* Loading Bar Container */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="w-64 h-1.5 bg-gray-100 rounded-full overflow-hidden relative shadow-inner"
            >
              {/* Progress Fill */}
              <motion.div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-yellow-500 via-yellow-400 to-yellow-500"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
              {/* Shimmer Effect */}
              <motion.div
                animate={{ x: ['-100%', '200%'] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/60 to-transparent"
              />
            </motion.div>

            {/* Premium Typography Text */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="mt-8 text-gray-800 font-medium tracking-[0.15em] sm:tracking-[0.2em] text-[10px] sm:text-xs uppercase text-center px-4"
            >
              Preparing Your Premium Car Care Experience...
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
