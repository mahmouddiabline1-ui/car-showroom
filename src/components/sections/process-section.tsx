"use client";

import { Car as CarIcon, PhoneCall, KeyRound } from "lucide-react";

const steps = [
  {
    icon: CarIcon,
    title: "Choose A Car",
    description: "View our range of cars, and find the perfect one for your coming days.",
  },
  {
    icon: PhoneCall,
    title: "Come In Contact",
    description: "Our advisor team is ready to help with the booking process or any questions.",
  },
  {
    icon: KeyRound,
    title: "Enjoy Driving",
    description: "Receive the key and enjoy your car. We treat all our cars with respect.",
  },
];

export function ProcessSection() {
  return (
    <section className="bg-secondary py-20 md:py-32">
      <div className="px-6 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-medium tracking-tight text-foreground md:text-4xl">
              Car Rental Process
            </h2>
            <p className="mx-auto max-w-xl text-muted-foreground">
              Three simple steps between you and your next drive.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.title} className="relative flex flex-col items-center text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-border bg-background">
                  <step.icon className="h-7 w-7 text-foreground" strokeWidth={1.5} />
                </div>
                <span className="mb-2 font-display text-sm text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-2 text-lg font-medium text-foreground">{step.title}</h3>
                <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
