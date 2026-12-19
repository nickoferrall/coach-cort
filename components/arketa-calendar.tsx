"use client"

import Script from "next/script"

const ARKETA_CALENDAR_SRC =
  "https://app.arketa.co/iframe/cortfitnesspersonaltraining/calendar"
const ARKETA_EMBED_SCRIPT = "https://app.arketa.co/scripts/embed.js"

export function ArketaCalendar() {
  return (
    <>
      <iframe
        id="sutraWidgetIframe"
        src={ARKETA_CALENDAR_SRC}
        title="Cort Fitness class schedule and booking"
        width="100%"
        className="block w-full min-h-[640px] border-0 bg-white"
        allow="payment https://app.arketa.co https://pay.arketa.co; fullscreen"
        allowFullScreen
      />
      <Script src={ARKETA_EMBED_SCRIPT} strategy="afterInteractive" />
    </>
  )
}
