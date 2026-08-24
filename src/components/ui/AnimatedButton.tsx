"use client";
import { cn } from "@/lib/utils";
import React from "react";
import { motion } from "framer-motion";

export const AnimatedButton = ({
  children,
  className,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        "relative inline-flex h-14 overflow-hidden rounded-full p-[2px] focus:outline-none shadow-2xl shadow-orange-500/20",
        className
      )}
    >
      <motion.span 
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[-1000%] bg-[conic-gradient(from_90deg_at_50%_50%,#f97316_0%,#fbbf24_50%,#f97316_100%)]" 
      />
      <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 hover:bg-slate-900 transition-colors px-10 py-1 text-sm font-black uppercase tracking-widest text-white backdrop-blur-3xl">
        {children}
      </span>
    </motion.button>
  );
};
