"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Car as CarIcon, Plane, ShieldCheck, Clock, Users, Award } from "lucide-react";

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0) scale(1)" : "translateY(48px) scale(0.97)",
        transition: "opacity 0.6s ease-out, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
        transitionDelay: `${delay}ms`,
        willChange: "transform, opacity",
      }}
    >
      {children}
    </div>
  );
}

const features = [
  { icon: CarIcon, name: "Car Rental", description: "Daily, weekly, and monthly rentals across our full luxury fleet." },
  { icon: Plane, name: "Airport Pickup & Drop-off", description: "Meet-and-greet service at arrivals, with your car waiting at the curb." },
  { icon: ShieldCheck, name: "Luxury & Premium Cars", description: "A fleet of late-model sedans, SUVs, and sport models, fully insured." },
  { icon: Clock, name: "24/7 Roadside Assistance", description: "Help is one call away, anywhere you're driving, any hour of the day." },
  { icon: Users, name: "Chauffeur Service", description: "Book with a professional driver for weddings, VIP transport, or events." },
  { icon: Award, name: "Flexible Booking", description: "Free cancellation up to 24 hours before pickup, no hidden fees." },
];

export function FeaturesSection() {
  return (
    <section id="features" className="bg-background py-20 md:py-32">
      <div className="px-6 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-medium tracking-tight text-foreground md:text-4xl">
              Why Rent From Us
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Six reasons our clients book with us again on every trip.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
            {features.map((f, index) => (
              <Reveal key={f.name} delay={index * 70} className="h-full">
                <div className="group relative flex h-full min-h-[150px] flex-col rounded-xl border border-border bg-card p-4 transition-colors duration-300 hover:border-foreground/20 md:rounded-2xl md:p-6">
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-foreground/5 transition-all duration-300 group-hover:bg-foreground group-hover:text-background md:mb-4 md:h-12 md:w-12">
                    <f.icon className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <h4 className="mb-1.5 text-base font-medium leading-snug text-foreground md:mb-2 md:text-lg">
                    {f.name}
                  </h4>
                  <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground md:text-sm">
                    {f.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
