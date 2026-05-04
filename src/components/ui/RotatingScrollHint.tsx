"use client";

import { motion } from "framer-motion";

export function RotatingScrollHint() {
  return (
    <div className="absolute bottom-[40px] left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none z-10">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="relative flex items-center justify-center w-[120px] height-[120px]"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path
            id="circlePath"
            d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
            fill="none"
          />
          <text className="fill-white/30 text-[6.5px] font-light uppercase tracking-[0.2em] font-mono">
            <textPath href="#circlePath">
              Scroll to Explore Â· Scroll to Explore Â·
            </textPath>
          </text>
        </svg>

        {/* Center dot/indicator */}
        <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
               animate={{ y: [0, 5, 0], opacity: [0.3, 1, 0.3] }}
               transition={{ duration: 2, repeat: Infinity }}
               className="w-px h-[20px] bg-white/60"
            />
        </div>
      </motion.div>

      {/* Technical numbers around the edge */}
      <div className="absolute -bottom-2 font-mono text-[7px] text-white/20 tracking-widest">
        23.15.77.24
      </div>
    </div>
  );
}

