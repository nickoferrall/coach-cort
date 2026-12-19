import { ArketaCalendar } from "@/components/arketa-calendar"

export function Schedule({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel

  return (
    <section id="schedule" className="py-16 md:py-20 bg-white scroll-mt-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 md:mb-12">
          <Heading className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
            Weekly Class Schedule
          </Heading>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            View live class times and book directly from the calendar. All fitness levels welcome.
          </p>
        </div>

        <div className="mx-auto w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <ArketaCalendar />
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          If the calendar does not load,{" "}
          <a
            href="https://app.arketa.co/iframe/cortfitnesspersonaltraining/calendar"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium underline underline-offset-2"
          >
            open the full schedule
          </a>
          .
        </p>
      </div>
    </section>
  )
}
