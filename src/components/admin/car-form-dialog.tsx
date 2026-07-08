"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Car, CarCategory, CarStatus } from "@/lib/cars";

const categories: CarCategory[] = ["Sedan", "SUV", "Coupe", "Electric"];
const statuses: CarStatus[] = ["Available", "Booked", "Coming Soon"];

const emptyCar: Omit<Car, "id"> = {
  name: "",
  category: "Sedan",
  location: "Downtown Branch",
  price: "",
  year: String(new Date().getFullYear()),
  status: "Available",
  description: "",
  image: "/cars/car-01.jpg",
};

export function CarFormDialog({
  open,
  onOpenChange,
  car,
  onSave,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  car: Car | null;
  onSave: (data: Omit<Car, "id">, id?: number) => void;
}) {
  const [form, setForm] = useState<Omit<Car, "id">>(emptyCar);

  useEffect(() => {
    setForm(car ? { ...car } : emptyCar);
  }, [car, open]);

  const set = <K extends keyof Omit<Car, "id">>(key: K, value: Omit<Car, "id">[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{car ? "Edit Car" : "Add Car"}</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div>
            <Label htmlFor="name" className="mb-2 block">
              Name
            </Label>
            <Input id="name" value={form.name} onChange={(e) => set("name", e.target.value)} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label className="mb-2 block">Category</Label>
              <Select value={form.category} onValueChange={(v) => set("category", v as CarCategory)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="mb-2 block">Status</Label>
              <Select value={form.status} onValueChange={(v) => set("status", v as CarStatus)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="price" className="mb-2 block">
                Daily Rate
              </Label>
              <Input
                id="price"
                placeholder="$95/day"
                value={form.price}
                onChange={(e) => set("price", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="year" className="mb-2 block">
                Model Year
              </Label>
              <Input id="year" value={form.year} onChange={(e) => set("year", e.target.value)} />
            </div>
          </div>

          <div>
            <Label htmlFor="location" className="mb-2 block">
              Branch
            </Label>
            <Input
              id="location"
              value={form.location}
              onChange={(e) => set("location", e.target.value)}
            />
          </div>

          <div>
            <Label htmlFor="image" className="mb-2 block">
              Image Path
            </Label>
            <Input id="image" value={form.image} onChange={(e) => set("image", e.target.value)} />
          </div>

          <div>
            <Label htmlFor="description" className="mb-2 block">
              Description
            </Label>
            <Textarea
              id="description"
              rows={3}
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              onSave(form, car?.id);
              onOpenChange(false);
            }}
          >
            {car ? "Save Changes" : "Add Car"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
