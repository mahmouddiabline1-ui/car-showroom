import type { Car, CarCategory } from "@/lib/cars";

export interface CarSpecs {
  make: string;
  model: string;
  color: string;
  bodyType: string;
  engineOptions: string[];
  transmission: string;
  drivetrain: string;
  seatingCapacity: string;
}

const categorySpecs: Record<CarCategory, Omit<CarSpecs, "make" | "model">> = {
  Sedan: {
    color: "Black (sleek and modern finish)",
    bodyType: "Executive sedan",
    engineOptions: ["2.0L turbocharged 4-cylinder, 255 HP", "3.0L mild-hybrid inline-6, 375 HP"],
    transmission: "9-speed automatic transmission",
    drivetrain: "Rear-Wheel Drive (RWD), All-Wheel Drive optional",
    seatingCapacity: "5 passengers",
  },
  SUV: {
    color: "Black (sleek and modern finish)",
    bodyType: "Full-size luxury SUV",
    engineOptions: [
      "3.0L inline-6 mild-hybrid engine, 395 HP",
      "4.4L twin-turbocharged V8, 523 HP",
    ],
    transmission: "8-speed automatic transmission",
    drivetrain: "All-Wheel Drive (AWD)",
    seatingCapacity: "5 to 7 passengers depending on configuration",
  },
  Coupe: {
    color: "Black (sleek and modern finish)",
    bodyType: "Sport coupe",
    engineOptions: ["3.0L twin-turbocharged inline-6, 385 HP"],
    transmission: "8-speed dual-clutch transmission",
    drivetrain: "Rear-Wheel Drive (RWD)",
    seatingCapacity: "4 passengers",
  },
  Electric: {
    color: "Black (sleek and modern finish)",
    bodyType: "Electric performance sedan",
    engineOptions: ["Dual-motor electric powertrain, 480 HP, 400 km range"],
    transmission: "Single-speed automatic",
    drivetrain: "All-Wheel Drive (AWD)",
    seatingCapacity: "5 passengers",
  },
};

const interiorFeatures = [
  "Premium leather upholstery with handcrafted detailing",
  "Curved infotainment display with wireless Apple CarPlay & Android Auto",
  "Panoramic sunroof and customizable ambient lighting",
  "Executive rear seats with massage and ventilation options",
];

const technologyFeatures = [
  "Premium surround sound system",
  "Wireless charging and multiple USB-C ports",
  "Interactive digital driver display",
  "Voice assistant and over-the-air software updates",
];

const safetyFeatures = [
  "Adaptive Cruise Control, Lane Keep Assist, and Blind Spot Assist",
  "Automatic Emergency Braking and Driver Condition Monitor",
  "360° Surround Camera",
  "Rear Traffic Monitor",
];

const performanceFeatures = [
  "Adaptive air suspension for ultimate comfort",
  "Multiple selectable drive modes",
  "Refined, quiet cabin at highway speed",
];

const rentalConditions = [
  { title: "Contract and Annexes", body: "A valid rental agreement is signed at pickup, outlining mileage limits, fuel policy, and return condition." },
  { title: "Driving License and Age", body: "Renters must be 25 years or older with a valid driving license held for at least 2 years (international license required for visitors)." },
  { title: "Prices", body: "Daily rates are shown per 24-hour period. Weekly and monthly discounts are available on request." },
  { title: "Payments", body: "We accept cash, credit card, or pay-on-arrival. A refundable security deposit is required at pickup." },
  { title: "Traffic Fines", body: "Any traffic fines incurred during the rental period are the renter's responsibility and will be charged accordingly." },
  { title: "Insurance", body: "All rentals include comprehensive insurance, with an optional zero-excess upgrade available at booking." },
];

export function getCarSpecs(car: Car): CarSpecs {
  const [make, ...rest] = car.name.split(" ");
  return {
    make,
    model: rest.join(" ") || car.name,
    ...categorySpecs[car.category],
  };
}

export function getCarFeatures(car: Car) {
  const isSuv = car.category === "SUV";
  return {
    interior: interiorFeatures,
    technology: technologyFeatures,
    safety: safetyFeatures,
    performance: isSuv
      ? [...performanceFeatures, "Terrain Response system for off-road settings"]
      : performanceFeatures,
  };
}

export function getRentalConditions() {
  return rentalConditions;
}

export function getCarFaqs(car: Car) {
  return [
    {
      question: `How much does it cost to rent a ${car.name} in ${car.location}?`,
      answer: `The ${car.name} rents for ${car.price}, with discounted weekly and monthly rates available on request.`,
    },
    {
      question: `Can I rent a ${car.name} with a chauffeur?`,
      answer: "Yes — a professional chauffeur can be added to any booking for an additional daily fee.",
    },
    {
      question: `Is the ${car.name} available for weddings or events?`,
      answer: "Absolutely. We offer decorated wedding packages and hourly event bookings for this model.",
    },
    {
      question: "What is the minimum rental period?",
      answer: "The minimum rental period is 1 day, with flexible extensions available at any point during your booking.",
    },
  ];
}

export function getCarGallery(car: Car, allCars: Car[]): string[] {
  const sameCategory = allCars.filter((c) => c.category === car.category && c.id !== car.id);
  const extra = sameCategory.slice(0, 3).map((c) => c.image);
  return [car.image, ...extra];
}
