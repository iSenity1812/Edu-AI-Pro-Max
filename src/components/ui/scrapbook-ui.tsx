"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export const ScrapbookCard = ({
  children,
  className,
  rotate = 0,
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
}) => {
  return (
    <motion.div
      initial={{ rotate: rotate - 2, scale: 0.95, opacity: 0 }}
      whileInView={{ rotate: rotate, scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, type: "spring" }}
      className={cn(
        "bg-white p-6 shadow-xl border-4 border-white transform transition-all hover:scale-[1.02]",
        className
      )}
      style={{
        boxShadow: "5px 5px 15px rgba(0,0,0,0.1)",
      }}
    >
      {children}
    </motion.div>
  );
};

export const Sticker = ({
  children,
  className,
  color = "bg-secondary",
  rotate = 2,
}: {
  children: React.ReactNode;
  className?: string;
  color?: string;
  rotate?: number;
}) => {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center p-3 font-bold text-foreground border-2 border-white shadow-md transform",
        color,
        className
      )}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </div>
  );
};

export const Tape = ({ className, rotate = -5 }: { className?: string; rotate?: number }) => (
  <div
    className={cn("absolute w-32 h-8 bg-white/40 backdrop-blur-sm shadow-sm z-20", className)}
    style={{
      transform: `rotate(${rotate}deg)`,
      top: -15,
      left: "50%",
      marginLeft: "-4rem",
      maskImage: "url(\"data:image/svg+xml;utf8,<svg width='100%' height='100%' viewBox='0 0 100 100' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'><path d='M0 0 L100 0 L95 100 L5 100 Z' fill='black'/></svg>\")", // Rough edges simulation if needed, or just CSS
      // Simple tape look
      borderLeft: "2px solid rgba(255,255,255,0.4)",
      borderRight: "2px solid rgba(255,255,255,0.4)",
    }}
  />
);

export const HandwrittenText = ({
  children,
  className,
  as: Component = "p",
}: {
  children: React.ReactNode;
  className?: string;
  as?: any;
}) => {
  return (
    <Component
      className={cn("font-hand text-muted-foreground", className)}
      style={{
        fontFamily: "var(--font-patrick-hand)",
      }}
    >
      {children}
    </Component>
  );
};

export const StickerButton = ({
  children,
  className,
  onClick,
  variant = "primary",
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "accent";
}) => {
  const bgClass =
    variant === "primary"
      ? "bg-primary"
      : variant === "secondary"
      ? "bg-secondary"
      : "bg-accent";

  return (
    <motion.button
      whileHover={{ scale: 1.05, rotate: 2 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "px-6 py-3 rounded-full border-4 border-white shadow-lg font-bold text-lg text-primary-foreground transform transition-colors",
        bgClass,
        className
      )}
      onClick={onClick}
    >
      {children}
    </motion.button>
  );
};
