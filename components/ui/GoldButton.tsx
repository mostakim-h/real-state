"use client";

import { motion } from "framer-motion";

interface GoldButtonProps {
  children: React.ReactNode;
  variant?: "filled" | "outline";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export default function GoldButton({
  children,
  variant = "filled",
  size = "md",
  href,
  onClick,
  className = "",
  type = "button",
  disabled = false,
}: GoldButtonProps) {
  const sizeClasses = {
    sm: "px-5 py-2 text-xs",
    md: "px-7 py-3 text-sm",
    lg: "px-9 py-4 text-base",
  };

  const baseClasses = `
    inline-flex items-center justify-center gap-2
    font-medium tracking-wider uppercase
    rounded-sm cursor-pointer
    transition-all duration-300
    ${sizeClasses[size]}
  `;

  const variantClasses =
    variant === "filled"
      ? "bg-gold text-background hover:bg-gold-light hover:shadow-[0_0_30px_rgba(201,161,74,0.3)]"
      : "border border-gold text-gold hover:bg-gold hover:text-background";

  const disabledClasses = disabled ? "opacity-50 cursor-not-allowed hover:bg-auto hover:shadow-none pointer-events-none" : "";
  const combinedClasses = `${baseClasses} ${variantClasses} ${disabledClasses} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        className={combinedClasses}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={combinedClasses}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
    >
      {children}
    </motion.button>
  );
}
