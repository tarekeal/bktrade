"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { fadeIn } from "@/lib/animations";
import { useTranslation } from "@/lib/i18n";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const statsData = [
  { value: 15, suffix: "+", key: "years" as const },
  { value: 500, suffix: "+", key: "projects" as const },
  { value: 98, suffix: "%", key: "satisfaction" as const },
  { value: 50, suffix: "+", key: "team" as const },
];

function useCounter(target: number, isVisible: boolean, duration = 1500) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(step);
      }
    };

    animationFrame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrame);
  }, [target, isVisible, duration]);

  return count;
}

function StatItem({ stat, isVisible }: { stat: Stat; isVisible: boolean }) {
  const count = useCounter(stat.value, isVisible);

  return (
    <div className="flex flex-col items-center gap-1 py-6 sm:py-0">
      <span className="text-4xl font-bold text-secondary tabular-nums">
        {count}
        {stat.suffix}
      </span>
      <span className="text-sm text-muted-foreground uppercase tracking-wider text-center">
        {stat.label}
      </span>
    </div>
  );
}

export default function Stats() {
  const { t } = useTranslation();
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const handleIntersection = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      if (entries[0].isIntersecting) {
        setIsVisible(true);
      }
    },
    []
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.3,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [handleIntersection]);

  return (
    <section ref={ref} className="bg-muted/50 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate={isVisible ? "visible" : "hidden"}
          className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-0 sm:divide-x sm:divide-border"
        >
          {statsData.map((item) => (
            <StatItem key={item.key} stat={{ value: item.value, suffix: item.suffix, label: t.stats[item.key] }} isVisible={isVisible} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
