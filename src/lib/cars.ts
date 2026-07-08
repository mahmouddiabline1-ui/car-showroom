export type CarStatus = "Available" | "Booked" | "Coming Soon";
export type CarCategory = "Sedan" | "SUV" | "Coupe" | "Electric";

export interface Car {
  id: number;
  name: string;
  category: CarCategory;
  location: string;
  price: string;
  year: string;
  status: CarStatus;
  description: string;
  image: string;
}
