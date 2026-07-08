"use client";

export function ContactSection() {
  return (
    <section id="contact" className="bg-background py-20 md:py-32">
      <div className="px-6 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-16 text-center text-3xl font-medium tracking-tight text-foreground md:text-4xl">
            Get In Touch
          </h2>

          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:gap-20">
            <div className="space-y-8">
              <div>
                <h3 className="mb-2 text-sm font-medium text-foreground">Branch Address</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Falcons Rentals, 12 Ring Road, New Cairo, Cairo, Egypt
                </p>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-medium text-foreground">Phone</h3>
                <p className="text-sm text-muted-foreground">+20 2 2345 6789</p>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-medium text-foreground">Email</h3>
                <p className="text-sm text-muted-foreground">info@falcons.com</p>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-medium text-foreground">Working Hours</h3>
                <p className="text-sm text-muted-foreground">Sunday - Thursday: 9:00 AM - 6:00 PM</p>
              </div>

              <div>
                <h3 className="mb-2 text-sm font-medium text-foreground">Location</h3>
                <div className="aspect-video overflow-hidden rounded-lg border border-border bg-secondary">
                  <div className="flex h-full w-full items-center justify-center text-sm text-muted-foreground">
                    Google Maps Placeholder
                  </div>
                </div>
              </div>
            </div>

            <div>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">Full Name</label>
                  <input
                    type="text"
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Your full name"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">Email</label>
                  <input
                    type="email"
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">Phone</label>
                  <input
                    type="tel"
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="+20 XXX XXX XXXX"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-foreground">Message</label>
                  <textarea
                    rows={5}
                    className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Tell us which car you're interested in..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-foreground px-4 py-3 text-sm font-medium text-background transition-all hover:opacity-80"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
