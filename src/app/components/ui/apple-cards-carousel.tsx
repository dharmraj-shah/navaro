"use client";
import React, {
  useEffect,
  useState,
  createContext,
} from "react";
import {
  IconArrowNarrowLeft,
  IconArrowNarrowRight,
} from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import Link from "next/link";

interface CarouselProps {
  items: React.ReactElement[];
  initialScroll?: number;
}

type Card = {
  src: string;
  title: string;
  category: string;
  content?: React.ReactNode;
  href?: string;
  price?: string;
  description?: string;
};

export const CarouselContext = createContext<{
  onCardClose: (index: number) => void;
  currentIndex: number;
}>({
  onCardClose: () => {},
  currentIndex: 0,
});

export const Carousel = ({ items, initialScroll = 0 }: CarouselProps) => {
  const carouselRef = React.useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = React.useState(false);
  const [canScrollRight, setCanScrollRight] = React.useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollLeft = initialScroll;
      checkScrollability();
    }
  }, [initialScroll]);

  const checkScrollability = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth);
    }
  };

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -300, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 300, behavior: "smooth" });
    }
  };

  const handleCardClose = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = isMobile() ? 230 : 384;
      const gap = isMobile() ? 4 : 8;
      const scrollPosition = (cardWidth + gap) * (index + 1);
      carouselRef.current.scrollTo({
        left: scrollPosition,
        behavior: "smooth",
      });
      setCurrentIndex(index);
    }
  };

  const isMobile = () => {
    return window && window.innerWidth < 768;
  };

  return (
    <CarouselContext.Provider
      value={{ onCardClose: handleCardClose, currentIndex }}
    >
      <div className="relative w-full">
        <div
          className="flex w-full overflow-x-scroll overscroll-x-auto scroll-smooth py-10 [scrollbar-width:none] md:py-20"
          ref={carouselRef}
          onScroll={checkScrollability}
        >
          <div
            className={cn(
              "flex flex-row justify-start gap-4 pl-4",
              "mx-auto max-w-7xl",
            )}
          >
            {items.map((item, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.5,
                    delay: 0.2 * index,
                    ease: "easeOut",
                  },
                }}
                key={"card" + index}
                className="rounded-3xl last:pr-[5%] md:last:pr-[33%]"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Navigation Arrows ── */}
        <div className="mr-10 flex justify-end gap-2">
          <button
            className="relative z-40 flex h-10 w-10 items-center justify-center rounded-full bg-[#163A5F]/10 hover:bg-[#163A5F]/20 disabled:opacity-30 transition-all duration-200"
            onClick={scrollLeft}
            disabled={!canScrollLeft}
          >
            <IconArrowNarrowLeft className="h-5 w-5 text-[#163A5F]" />
          </button>
          <button
            className="relative z-40 flex h-10 w-10 items-center justify-center rounded-full bg-[#163A5F]/10 hover:bg-[#163A5F]/20 disabled:opacity-30 transition-all duration-200"
            onClick={scrollRight}
            disabled={!canScrollRight}
          >
            <IconArrowNarrowRight className="h-5 w-5 text-[#163A5F]" />
          </button>
        </div>
      </div>
    </CarouselContext.Provider>
  );
};

export const Card = ({
  card,
  index,
}: {
  card: Card;
  index: number;
  layout?: boolean;
}) => {
  return (
    <Link
      href={card.href || `/destinations/${card.title.toLowerCase().replace(/\s+/g, '-')}`}
      className="group relative z-10 flex h-[320px] w-[200px] sm:h-[360px] sm:w-[240px] md:h-[480px] md:w-80 flex-col items-start justify-start overflow-hidden rounded-3xl bg-gray-100 cursor-pointer"
    >
      {/* ── Top fade — behind text ── */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-48 bg-gradient-to-b from-black/75 via-black/40 to-transparent" />

      {/* ── Bottom fade — behind price/CTA ── */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-40 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* ── Text content — top ── */}
      <div className="relative z-40 p-5 md:p-7">
        <p className="text-left text-xs font-medium text-white/70 tracking-[0.15em] uppercase mb-1">
          {card.category}
        </p>
        <p className="text-left text-lg md:text-2xl font-semibold text-white [text-wrap:balance]">
          {card.title}
        </p>
        {card.description && (
          <p className="mt-2 text-xs md:text-sm text-white/60 line-clamp-3 max-w-[200px]">
            {card.description}
          </p>
        )}
      </div>

      {/* ── Bottom info — price + CTA ── */}
      <div className="absolute bottom-0 left-0 right-0 z-40 p-5 md:p-7 flex items-center justify-between">
        {card.price && (
          <span className="text-white text-xs font-medium bg-black/30 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1">
            {card.price}
          </span>
        )}
        <div className="ml-auto flex items-center gap-1 text-white/60 text-xs group-hover:text-white transition-colors duration-200">
          <span>View Trip</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d='M7 17L17 7M17 7H7M17 7v10' />
          </svg>
        </div>
      </div>

      {/* ── Hover overlay ── */}
      <div className="absolute inset-0 z-20 bg-[#163A5F]/0 group-hover:bg-[#163A5F]/15 transition-all duration-300" />

      {/* ── Image — no blur ── */}
      <img
        src={card.src}
        alt={card.title}
        className="absolute inset-0 z-10 h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
        decoding="async"
      />
    </Link>
  );
};