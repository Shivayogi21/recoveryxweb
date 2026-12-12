
"use client";

import React from "react";

interface BentoGridProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

interface BentoCardProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  background?: React.ReactNode;
}

export function BentoGrid({
  children,
  className = "",
  ...props
}: BentoGridProps) {
  return (
    <div
      className={`grid grid-cols-1 gap-4 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function BentoCard({
  children,
  background,
  className = "",
  ...props
}: BentoCardProps) {
  return (
    <article
      className={`group relative overflow-hidden ${className}`}
      {...props}
    >
      {background && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {background}
        </div>
      )}

      <div className="relative z-10 h-full">
        {children}
      </div>
    </article>
  );
}
