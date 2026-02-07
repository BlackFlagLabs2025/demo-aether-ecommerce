import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  glassEffect?: boolean;
}

export function Card({
  children,
  className = "",
  hover = false,
  glow = false,
  glassEffect = false,
}: CardProps) {
  const baseStyles = "rounded-xl border transition-all duration-300";

  const glassStyles = glassEffect
    ? "bg-black/40 backdrop-blur-xl border-white/10"
    : "bg-zinc-900/90 border-zinc-800";

  const hoverStyles = hover
    ? "hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/20 cursor-pointer hover:-translate-y-1"
    : "";

  const glowStyles = glow
    ? "shadow-lg shadow-cyan-500/20"
    : "";

  return (
    <div className={`${baseStyles} ${glassStyles} ${hoverStyles} ${glowStyles} ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`p-6 pb-3 ${className}`}>{children}</div>;
}

export function CardContent({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`p-6 pt-0 ${className}`}>{children}</div>;
}

export function CardFooter({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`p-6 pt-3 border-t border-white/5 ${className}`}>
      {children}
    </div>
  );
}
