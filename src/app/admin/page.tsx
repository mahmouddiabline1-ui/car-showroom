"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CarFormDialog } from "@/components/admin/car-form-dialog";
import type { Car, CarStatus } from "@/lib/cars";
import initialCars from "@/data/cars.json";

const statusStyles: Record<CarStatus, string> = {
  Available: "bg-green-100 text-green-700 border-green-200",
  Booked: "bg-blue-100 text-blue-700 border-blue-200",
  "Coming Soon": "bg-amber-100 text-amber-700 border-amber-200",
};

export default function AdminPage() {
  const [cars, setCars] = useState<Car[]>(initialCars as Car[]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCar, setEditingCar] = useState<Car | null>(null);

  const openNew = () => {
    setEditingCar(null);
    setDialogOpen(true);
  };

  const openEdit = (car: Car) => {
    setEditingCar(car);
    setDialogOpen(true);
  };

  const handleSave = (data: Omit<Car, "id">, id?: number) => {
    if (id) {
      setCars((prev) => prev.map((c) => (c.id === id ? { id, ...data } : c)));
    } else {
      const nextId = cars.length > 0 ? Math.max(...cars.map((c) => c.id)) + 1 : 1;
      setCars((prev) => [...prev, { id: nextId, ...data }]);
    }
  };

  const handleDelete = (id: number) => {
    if (confirm("Remove this car from the fleet?")) {
      setCars((prev) => prev.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border px-6 py-4 md:px-12">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div>
            <Link href="/" className="font-display text-lg text-foreground">
              Falcons
            </Link>
            <p className="text-xs text-muted-foreground">Admin Dashboard</p>
          </div>
          <Link href="/" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
            View Site
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10 md:px-12">
        <div className="mb-4 rounded-lg border border-dashed border-border bg-secondary/50 px-4 py-3 text-xs text-muted-foreground">
          Demo mode: changes here are kept in memory for this session only and reset on page reload.
        </div>

        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-medium tracking-tight text-foreground">Fleet Management</h1>
            <p className="mt-1 text-sm text-muted-foreground">{cars.length} cars in the fleet</p>
          </div>
          <Button onClick={openNew} className="rounded-full">
            <Plus className="h-4 w-4" />
            Add Car
          </Button>
        </div>

        <div className="overflow-hidden rounded-xl border border-border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16"></TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Branch</TableHead>
                <TableHead>Daily Rate</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cars.map((car) => (
                <TableRow key={car.id}>
                  <TableCell>
                    <div className="relative h-10 w-14 overflow-hidden rounded-md bg-secondary">
                      <Image src={car.image} alt={car.name} fill className="object-cover" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium text-foreground">{car.name}</TableCell>
                  <TableCell className="text-muted-foreground">{car.category}</TableCell>
                  <TableCell className="text-muted-foreground">{car.location}</TableCell>
                  <TableCell className="text-muted-foreground">{car.price}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={statusStyles[car.status]}>
                      {car.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button size="icon-sm" variant="ghost" onClick={() => openEdit(car)} aria-label="Edit">
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon-sm"
                        variant="ghost"
                        onClick={() => handleDelete(car.id)}
                        aria-label="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </main>

      <CarFormDialog open={dialogOpen} onOpenChange={setDialogOpen} car={editingCar} onSave={handleSave} />
    </div>
  );
}
