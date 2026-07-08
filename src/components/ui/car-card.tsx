"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { CarImage } from "@/components/car-image";
import { Car, CarStatus } from "@/lib/cars";

const statusStyles: Record<CarStatus, string> = {
  Available: "bg-green-100 text-green-700 border-green-200",
  "Coming Soon": "bg-amber-100 text-amber-700 border-amber-200",
  Booked: "bg-blue-100 text-blue-700 border-blue-200",
};

export function CarCard({ car }: { car: Car }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <CarImage
          src={car.image}
          alt={car.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-all duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute left-4 top-4">
          <span
            className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${statusStyles[car.status]}`}
          >
            {car.status}
          </span>
        </div>
        <div className="absolute right-4 top-4">
          <span className="inline-block rounded-full bg-foreground px-3 py-1 text-xs font-medium text-background">
            {car.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-3">
          <h3 className="text-lg font-medium leading-snug text-foreground transition-colors group-hover:text-primary">
            {car.name}
          </h3>
          <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {car.location}
          </p>
        </div>

        <p className="mb-4 line-clamp-2 text-sm text-muted-foreground">{car.description}</p>

        <div className="mb-4 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-lg bg-secondary/50 p-2">
            <p className="text-xs text-muted-foreground">Daily Rate</p>
            <p className="font-medium text-foreground">{car.price}</p>
          </div>
          <div className="rounded-lg bg-secondary/50 p-2">
            <p className="text-xs text-muted-foreground">Model Year</p>
            <p className="font-medium text-foreground">{car.year}</p>
          </div>
        </div>

        <Link
          href={`/cars/${car.id}`}
          className="block w-full rounded-full bg-foreground px-4 py-2.5 text-center text-sm font-medium text-background transition-all hover:opacity-80"
        >
          Rent Now
        </Link>
      </div>
    </div>
  );
}
