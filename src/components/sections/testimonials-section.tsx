"use client";

const testimonials = [
  { quote: "Bought a Mercedes from them and the service was professional from start to finish.", name: "Ahmed Sami", role: "C 200 Buyer" },
  { quote: "The financing made things so much easier, and the car arrived exactly on schedule.", name: "Mona Fathy", role: "X5 Buyer" },
  { quote: "The pre-sale inspection gave me real peace of mind — no surprises afterward.", name: "Karim Adel", role: "A6 Buyer" },
  { quote: "Traded in my old car and drove off in a Cayenne the same afternoon. Painless.", name: "Youssef Nabil", role: "Cayenne Buyer" },
  { quote: "Their team found me an ES 300 within budget in under a week.", name: "Salma Ezzat", role: "ES 300 Buyer" },
  { quote: "Doorstep delivery meant I never had to take a day off work.", name: "Hassan Tarek", role: "Evoque Buyer" },
  { quote: "Certified pre-owned program is legit — my XC60 drives like new.", name: "Nour Ibrahim", role: "XC60 Buyer" },
  { quote: "From test drive to paperwork, everything was handled in two days.", name: "Omar Reda", role: "Ghibli Buyer" },
];

export function TestimonialsSection() {
  return (
    <section id="reviews" className="bg-background">
      <div className="px-6 py-20 md:px-12 lg:px-20">
        <h2 className="text-center text-3xl font-medium tracking-tight text-foreground md:text-4xl">
          What Our Clients Say
        </h2>
      </div>

      <div className="px-6 pb-24 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="relative rounded-2xl border border-border bg-card p-6">
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div>
                <p className="text-sm font-medium text-foreground">{testimonial.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
