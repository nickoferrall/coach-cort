import { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Schedule } from "@/components/schedule"

export const metadata: Metadata = {
  title: "Class Schedule - Cort Fitness Etobicoke",
  description:
    "View the live Cort Fitness class schedule in Etobicoke and book group classes, HYROX training, and youth sessions.",
  alternates: {
    canonical: "https://coachcort.com/schedule",
  },
  openGraph: {
    title: "Class Schedule - Cort Fitness Etobicoke",
    description:
      "View the live Cort Fitness class schedule in Etobicoke and book group classes, HYROX training, and youth sessions.",
    url: "https://coachcort.com/schedule",
    images: ["https://res.cloudinary.com/dngpzsztf/image/upload/q_auto,f_auto/coach-cort/strength-training-in-Etobicoke.jpg"],
  },
}

export default function SchedulePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-24 md:pt-28">
        <Schedule headingLevel="h1" />
      </div>
      <Footer />
    </main>
  )
}
