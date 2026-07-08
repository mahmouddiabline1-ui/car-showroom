"use client";

import Link from "next/link";
import { CarImage } from "@/components/car-image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { Car } from "@/lib/cars";
import carsData from "@/data/cars.json";

const cars = carsData as Car[];

export function FleetSliderSection() {
  return (
    <section className="bg-background px-6 py-20 md:px-12 md:py-28 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="mb-4 text-3xl font-medium tracking-tight text-foreground md:text-4xl">
            Our Luxury Fleet
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Swipe through the fleet — every car is available with or without a chauffeur.
          </p>
        </div>

        <Carousel opts={{ align: "start", loop: true }} className="w-full">
          <CarouselContent className="-ml-4">
            {cars.map((car) => (
              <CarouselItem key={car.id} className="basis-full pl-4 sm:basis-1/2 lg:basis-1/3">
                <Link
                  href={`/cars/${car.id}`}
                  className="group block overflow-hidden rounded-2xl border border-border bg-card"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
                    <CarImage
                      src={car.image}
                      alt={car.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between p-5">
                    <div>
                      <h3 className="text-base font-medium text-foreground">{car.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{car.category}</p>
                    </div>
                    <span className="text-sm font-medium text-foreground">{car.price}</span>
                  </div>
                </Link>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-8 flex justify-center gap-3">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
