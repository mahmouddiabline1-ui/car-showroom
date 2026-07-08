"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import type { Car } from "@/lib/cars";

const locations = ["Downtown Branch", "Airport Branch", "Hotel Delivery"];

export function CarBookingSidebar({ car }: { car: Car }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="sticky top-24 rounded-2xl border border-border bg-card p-6">
      <div className="mb-6">
        <span className="text-3xl font-semibold text-foreground">{car.price.split("/")[0]}</span>
        <span className="text-sm text-muted-foreground"> / day</span>
      </div>

      <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
        <div>
          <Label className="mb-2 block text-xs text-muted-foreground">Pick Up Location</Label>
          <Select defaultValue={car.location}>
            <SelectTrigger className="w-full">
              <SelectValue />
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
          <Label className="mb-2 block text-xs text-muted-foreground">Drop Off Location</Label>
          <Select defaultValue={car.location}>
            <SelectTrigger className="w-full">
              <SelectValue />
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

        <div className="grid grid-cols-2 gap-3">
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
            <Label htmlFor="return-date" className="mb-2 block text-xs text-muted-foreground">
              Return Date
            </Label>
            <input
              id="return-date"
              type="date"
              className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="quantity" className="mb-2 block text-xs text-muted-foreground">
            Quantity
          </Label>
          <Input
            id="quantity"
            type="number"
            min={1}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
            className="w-24"
          />
        </div>

        <Button type="submit" size="lg" className="w-full rounded-full">
          Rent Now
        </Button>
      </form>

      <div className="mt-6 space-y-1.5 border-t border-border pt-6 text-xs text-muted-foreground">
        <p>24/7 Roadside Assistance</p>
        <p>Free Cancellation & Return</p>
        <p>Rent Now, Pay When You Arrive</p>
      </div>
    </div>
  );
}
