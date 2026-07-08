"use client";

import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Car } from "@/lib/cars";
import carsData from "@/data/cars.json";

const cars = carsData as Car[];

const locations = ["Downtown Branch", "Airport Branch", "Hotel Delivery"];

export function BookingWidget() {
  return (
    <div className="relative z-10 isolate mx-auto w-full max-w-5xl bg-background px-6 py-12">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="grid grid-cols-1 gap-4 rounded-2xl border border-border bg-card p-6 shadow-lg sm:grid-cols-2 lg:grid-cols-6 lg:items-end lg:gap-3"
      >
        <div className="lg:col-span-2">
          <Label htmlFor="car-type" className="mb-2 block text-xs text-muted-foreground">
            Choose Car Type
          </Label>
          <Select>
            <SelectTrigger id="car-type" className="w-full">
              <SelectValue placeholder="Any car" />
            </SelectTrigger>
            <SelectContent>
              {cars.map((car) => (
                <SelectItem key={car.id} value={String(car.id)}>
                  {car.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="pickup-location" className="mb-2 block text-xs text-muted-foreground">
            Pick Up Location
          </Label>
          <Select>
            <SelectTrigger id="pickup-location" className="w-full">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              {locations.map((loc) => (
                <SelectItem key={loc} value={loc}>
                  {loc}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="pickup-date" className="mb-2 block text-xs text-muted-foreground">
            Pick Up Date
          </Label>
          <input
            id="pickup-date"
            type="date"
            className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div>
          <Label htmlFor="dropoff-location" className="mb-2 block text-xs text-muted-foreground">
            Drop Off Location
          </Label>
          <Select>
            <SelectTrigger id="dropoff-location" className="w-full">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              {locations.map((loc) => (
                <SelectItem key={loc} value={loc}>
                  {loc}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="return-date" className="mb-2 block text-xs text-muted-foreground">
            Return Date
          </Label>
          <input
            id="return-date"
            type="date"
            className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <button
          type="submit"
          className={cn(buttonVariants({ size: "default" }), "rounded-full sm:col-span-2 lg:col-span-6")}
        >
          Rent Now
        </button>
      </form>
    </div>
  );
}
