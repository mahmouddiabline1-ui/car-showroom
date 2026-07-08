"use client";

import { useEffect, useRef, useState } from "react";
import { CarImage } from "@/components/car-image";

const word = "FALCONS";

const sideImages = [
  { src: "/cars/car-02.jpg", alt: "BMW X5", position: "left", span: 1 },
  { src: "/cars/car-04.jpg", alt: "Porsche Cayenne", position: "left", span: 1 },
  { src: "/cars/car-06.jpg", alt: "Range Rover Evoque", position: "right", span: 1 },
  { src: "/cars/car-09.jpg", alt: "Maserati Ghibli", position: "right", span: 1 },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollableHeight = window.innerHeight * 2;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const textOpacity = Math.max(0, 1 - scrollProgress / 0.2);
  const imageProgress = Math.max(0, Math.min(1, (scrollProgress - 0.2) / 0.8));

  const centerWidth = 100 - imageProgress * 80;
  const centerHeight = 100;
  const sideWidth = imageProgress * 40;
  const sideOpacity = imageProgress;
  const sideTranslateLeft = -100 + imageProgress * 100;
  const sideTranslateRight = 100 - imageProgress * 100;
  const gap = imageProgress * 8;
  const sideTranslateY = -(imageProgress * 15);

  return (
    <section id="hero" ref={sectionRef} className="relative isolate bg-background">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="flex h-full w-full items-center justify-center">
          <div className="relative flex h-full w-full items-stretch justify-center" style={{ gap: `${gap}px` }}>
            <div
              className="flex h-full flex-row will-change-transform"
              style={{
                width: `${sideWidth}%`,
                gap: `${gap}px`,
                transform: `translateX(${sideTranslateLeft}%) translateY(${sideTranslateY}%)`,
                opacity: sideOpacity,
              }}
            >
              {sideImages
                .filter((img) => img.position === "left")
                .map((img, idx) => (
                  <div key={idx} className="relative h-full overflow-hidden will-change-transform" style={{ flex: img.span }}>
                    <CarImage src={img.src} alt={img.alt} fill sizes="20vw" className="object-cover" />
                  </div>
                ))}
            </div>

            <div
              className="relative overflow-hidden will-change-transform"
              style={{ width: `${centerWidth}%`, height: `${centerHeight}%`, flex: "0 0 auto" }}
            >
              <div
                className="absolute inset-0 z-20 flex items-center justify-center"
                style={{ opacity: textOpacity, transform: "translateY(-120px)" }}
              >
                <h1
                  className="font-display whitespace-nowrap text-[13vw] leading-[0.9] tracking-tighter text-white md:text-[10vw]"
                  style={{ textShadow: "0 2px 30px rgba(0,0,0,0.55), 0 1px 4px rgba(0,0,0,0.6)" }}
                >
                  {word.split("").map((letter, index) => (
                    <span
                      key={index}
                      className="inline-block animate-[slideUp_0.8s_ease-out_forwards] opacity-0"
                      style={{ animationDelay: `${index * 0.06}s` }}
                    >
                      {letter}
                    </span>
                  ))}
                </h1>
              </div>

              <CarImage
                src="/cars/car-01.jpg"
                alt="Mercedes-Benz C 200"
                fill
                priority
                sizes="60vw"
                className="absolute inset-0 z-10 object-cover brightness-[0.6]"
              />
            </div>

            <div
              className="flex h-full flex-row will-change-transform"
              style={{
                width: `${sideWidth}%`,
                gap: `${gap}px`,
                transform: `translateX(${sideTranslateRight}%) translateY(${sideTranslateY}%)`,
                opacity: sideOpacity,
              }}
            >
              {sideImages
                .filter((img) => img.position === "right")
                .map((img, idx) => (
                  <div key={idx} className="relative h-full overflow-hidden will-change-transform" style={{ flex: img.span }}>
                    <CarImage src={img.src} alt={img.alt} fill sizes="20vw" className="object-cover" />
                  </div>
                ))}
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 px-6 pb-12 md:px-12 md:pb-16 lg:px-20 lg:pb-20"
          style={{ opacity: textOpacity }}
        >
          <p className="mx-auto max-w-2xl text-center text-2xl leading-relaxed text-white md:text-3xl lg:text-[2.5rem] lg:leading-snug">
            Premium luxury car rentals, with or without a chauffeur — booked in minutes.
          </p>
        </div>
      </div>

      <div className="h-[200vh]" />
    </section>
  );
}
