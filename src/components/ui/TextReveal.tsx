"use client";

import { FC, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  text: string;
  className?: string;
}

export const TextReveal: FC<TextRevealProps> = ({ text, className }) => {
  const targetRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 80%", "end 50%"],
  });

  const words = text.split(" ");

  return (
    <div ref={targetRef} className={cn("relative z-0 min-h-[120vh]", className)}>
      <div className="sticky top-0 mx-auto flex min-h-[50vh] max-w-6xl items-center bg-transparent px-[1rem] py-[5rem]">
        <p className="flex flex-wrap justify-center p-5 text-4xl font-black text-slate-800/10 md:text-5xl lg:text-7xl leading-tight">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]}>
                {word}
              </Word>
            );
          })}
        </p>
      </div>
    </div>
  );
};

const Word = ({ children, progress, range }: any) => {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className="relative mx-1 lg:mx-2.5 my-2">
      <span className={"absolute opacity-10"}>{children}</span>
      <motion.span style={{ opacity: opacity }} className={"text-slate-900 drop-shadow-sm"}>
        {children}
      </motion.span>
    </span>
  );
};
