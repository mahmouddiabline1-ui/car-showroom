import { notFound } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CarImage } from "@/components/car-image";
import { CarBookingSidebar } from "@/components/cars/car-booking-sidebar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import type { Car } from "@/lib/cars";
import carsData from "@/data/cars.json";
import {
  getCarSpecs,
  getCarFeatures,
  getRentalConditions,
  getCarFaqs,
  getCarGallery,
} from "@/lib/car-details";

const cars = carsData as Car[];

export function generateStaticParams() {
  return cars.map((car) => ({ id: String(car.id) }));
}

function FeatureList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-medium text-foreground">{title}</h3>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
            <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-foreground/40" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function CarDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const car = cars.find((c) => c.id === Number(id));
  if (!car) notFound();

  const specs = getCarSpecs(car);
  const features = getCarFeatures(car);
  const conditions = getRentalConditions();
  const faqs = getCarFaqs(car);
  const gallery = getCarGallery(car, cars);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-28">
        <div className="px-6 md:px-12 lg:px-20">
          <div className="mx-auto max-w-6xl">
            <p className="mb-2 text-sm text-muted-foreground">
              <Link href="/#models" className="hover:text-foreground">
                Luxury Cars
              </Link>
            </p>
            <h1 className="mb-8 text-3xl font-medium tracking-tight text-foreground md:text-4xl">
              Rent {car.name} {car.year} in {car.location}
            </h1>
          </div>
        </div>

        <div className="px-6 md:px-12 lg:px-20">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 pb-24 lg:grid-cols-[1fr_360px]">
            <div className="space-y-14">
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-secondary">
                <CarImage src={car.image} alt={car.name} fill priority sizes="70vw" className="object-cover" />
                <div className="absolute left-4 top-4">
                  <Badge className="bg-foreground text-background">{car.status}</Badge>
                </div>
              </div>

              <section>
                <h2 className="mb-3 text-xl font-medium text-foreground">General Information</h2>
                <p className="leading-relaxed text-muted-foreground">
                  Looking for {car.name} rental in {car.location}? Falcons offers the {car.year} {car.name} —
                  {car.category === "SUV" ? " a prestigious full-size luxury SUV" : " a refined, premium " + car.category.toLowerCase()},
                  available for VIP transfers, weddings, business travel, and executive events.
                </p>
              </section>

              <section>
                <h2 className="mb-4 text-xl font-medium text-foreground">
                  {car.name} {car.year} — General Information
                </h2>
                <dl className="grid grid-cols-1 gap-x-8 gap-y-3 rounded-xl border border-border bg-card p-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-muted-foreground">Make & Model</dt>
                    <dd className="text-sm font-medium text-foreground">
                      {specs.make} {specs.model}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Year</dt>
                    <dd className="text-sm font-medium text-foreground">{car.year}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Color</dt>
                    <dd className="text-sm font-medium text-foreground">{specs.color}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Body Type</dt>
                    <dd className="text-sm font-medium text-foreground">{specs.bodyType}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-muted-foreground">Engine Options</dt>
                    <dd className="text-sm font-medium text-foreground">
                      {specs.engineOptions.map((e) => (
                        <div key={e}>{e}</div>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Transmission</dt>
                    <dd className="text-sm font-medium text-foreground">{specs.transmission}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Drivetrain</dt>
                    <dd className="text-sm font-medium text-foreground">{specs.drivetrain}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Seating Capacity</dt>
                    <dd className="text-sm font-medium text-foreground">{specs.seatingCapacity}</dd>
                  </div>
                </dl>
              </section>

              <section className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <FeatureList title="Interior Features" items={features.interior} />
                <FeatureList title="Technology" items={features.technology} />
                <FeatureList title="Safety Features" items={features.safety} />
                <FeatureList title="Performance" items={features.performance} />
              </section>

              <section>
                <h2 className="mb-4 text-xl font-medium text-foreground">Image Gallery</h2>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {gallery.map((src, idx) => (
                    <div key={idx} className="relative aspect-square overflow-hidden rounded-lg border border-border bg-secondary">
                      <CarImage src={src} alt={`${car.name} photo ${idx + 1}`} fill sizes="200px" className="object-cover" />
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="mb-4 text-xl font-medium text-foreground">Rental Conditions</h2>
                <Accordion multiple={false}>
                  {conditions.map((c, idx) => (
                    <AccordionItem key={c.title} value={`condition-${idx}`}>
                      <AccordionTrigger>
                        {idx + 1}. {c.title}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">{c.body}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>

              <section>
                <h2 className="mb-4 text-xl font-medium text-foreground">
                  Frequently Asked Questions — {car.name} Rental
                </h2>
                <Accordion multiple={false}>
                  {faqs.map((f, idx) => (
                    <AccordionItem key={f.question} value={`faq-${idx}`}>
                      <AccordionTrigger>
                        {idx + 1}. {f.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">{f.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </section>
            </div>

            <div>
              <CarBookingSidebar car={car} />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
