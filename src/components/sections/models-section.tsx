"use client";

import { CarCard } from "@/components/ui/car-card";
import type { Car } from "@/lib/cars";
import carsData from "@/data/cars.json";

const cars = carsData as Car[];

export function ModelsSection() {
  return (
    <section id="models" className="bg-background py-20 md:py-32">
      <div className="px-6 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-medium tracking-tight text-foreground md:text-4xl">
              Rental Car Types
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Browse the full fleet across sedans, SUVs, coupes, and electric models — every car ready to book today.
            </p>
          </div>

          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {["All", "Sedan", "SUV", "Coupe", "Electric"].map((category) => (
              <button
                key={category}
                className="rounded-full border border-border bg-background px-5 py-2 text-sm font-medium text-foreground transition-all duration-300 hover:bg-foreground hover:text-background"
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
