import Script from "next/script"

export function Schedule() {
  return (
    <section id="schedule" className="scroll-mt-32 py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
            Weekly Class Schedule
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join our group classes led by expert trainers. All fitness levels welcome.
          </p>
        </div>

        <div className="w-full overflow-hidden rounded-2xl bg-white">
          <iframe
            id="sutraWidgetIframe"
            src="https://app.arketa.co/iframe/cortfitnesspersonaltraining/calendar"
            title="Cort Fitness class schedule"
            width="100%"
            className="block w-full min-h-[720px] border-0 md:min-h-[860px]"
            allow="payment https://app.arketa.co https://pay.arketa.co; fullscreen"
          />
        </div>
      </div>
      <Script src="https://app.arketa.co/scripts/embed.js" strategy="afterInteractive" />
    </section>
  )
}
