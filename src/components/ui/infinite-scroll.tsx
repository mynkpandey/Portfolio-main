"use client";
import React, { useEffect, useRef } from "react";

interface InfiniteScrollProps {
  children: React.ReactNode;
  speed?: number;
  direction?: "left" | "right";
  className?: string;
}

export const InfiniteScroll: React.FC<InfiniteScrollProps> = ({
  children,
  speed = 30,
  direction = "left",
  className = "",
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollElement = scrollRef.current;
    const innerElement = innerRef.current;

    if (!scrollElement || !innerElement) return;

    const scrollWidth = innerElement.scrollWidth / 2; // Divide by 2 because we duplicate content
    let animationId: number;
    let currentPosition = direction === "left" ? 0 : -scrollWidth;

    const animate = () => {
      if (direction === "left") {
        currentPosition -= 1;
        if (currentPosition <= -scrollWidth) {
          currentPosition = 0;
        }
      } else {
        currentPosition += 1;
        if (currentPosition >= 0) {
          currentPosition = -scrollWidth;
        }
      }

      if (innerElement) {
        innerElement.style.transform = `translateX(${currentPosition}px)`;
      }

      // Control speed - higher speed value = slower animation
      setTimeout(() => {
        animationId = requestAnimationFrame(animate);
      }, speed);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [speed, direction]);

  return (
    <div
      ref={scrollRef}
      className={`overflow-hidden whitespace-nowrap ${className}`}
      style={{ width: "100%" }}
    >
      <div
        ref={innerRef}
        className="inline-flex"
        style={{ willChange: "transform" }}
      >
        {children}
        {children}
      </div>
    </div>
  );
};

export default InfiniteScroll;
