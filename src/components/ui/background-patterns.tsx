import React from "react";
import { cn } from "../../lib/utils";

export function DotBackground({
  children,
  className,
  containerClassName,
}: {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <div
      className={cn(
        "h-full w-full bg-[#0a0a0a] relative",
        containerClassName
      )}
      style={{
        backgroundImage: `radial-gradient(circle, rgba(255, 255, 255, 0.15) 1px, transparent 1px)`,
        backgroundSize: '25px 25px',
      }}
    >
      {/* Very subtle radial gradient overlay for depth */}
      <div className="absolute pointer-events-none inset-0 bg-gradient-radial from-transparent via-transparent to-black/10"></div>
      <div className={cn("relative z-20 w-full", className)}>
        {children}
      </div>
    </div>
  );
}

export function GridBackground({
  children,
  className,
  containerClassName,
}: {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <div
      className={cn(
        "h-screen w-full dark:bg-black bg-white dark:bg-grid-white/[0.2] bg-grid-black/[0.2] relative flex items-center justify-center",
        containerClassName
      )}
    >
      {/* Radial gradient for the container to give a faded look */}
      <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <div className={cn("relative z-20", className)}>
        {children}
      </div>
    </div>
  );
}

export function GridSmallBackground({
  children,
  className,
  containerClassName,
}: {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <div
      className={cn(
        "h-screen w-full dark:bg-black bg-white dark:bg-grid-small-white/[0.2] bg-grid-small-black/[0.2] relative flex items-center justify-center",
        containerClassName
      )}
    >
      {/* Radial gradient for the container to give a faded look */}
      <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <div className={cn("relative z-20", className)}>
        {children}
      </div>
    </div>
  );
}
