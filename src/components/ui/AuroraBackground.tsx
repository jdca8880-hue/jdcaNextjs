"use client";
import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";
import { motion } from "framer-motion";

export const AuroraBackground = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => {
  return (
    <div
      className={cn(
        "relative flex flex-col w-full min-h-screen items-center justify-center bg-slate-950 text-slate-50 overflow-hidden",
        className
      )}
    >
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{
            rotate: [0, 180, 360],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear",
          }}
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-blue-600/30 rounded-full blur-[100px] mix-blend-screen"
        />
        <motion.div
          animate={{
            rotate: [0, -180, -360],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "linear",
          }}
          className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-orange-600/20 rounded-full blur-[120px] mix-blend-screen"
        />
        <motion.div
          animate={{
            y: [-100, 100, -100],
            x: [-50, 50, -50],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-emerald-600/20 rounded-full blur-[90px] mix-blend-screen"
        />
        <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[60px] z-10" />
      </div>
      <div className="relative z-20 w-full h-full flex flex-col items-center justify-center">
        {children}
      </div>
    </div>
  );
};
