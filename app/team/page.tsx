import { Header } from "@/components/header"
import { Team } from "@/components/team"
import { Footer } from "@/components/footer"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Trainers - Cort Fitness Etobicoke",
  description:
    "Meet the dedicated trainers at Cort Fitness. Our experienced personal trainers, coaches, and specialists are committed to helping you achieve your fitness goals.",
  keywords: [
    "Cort Fitness trainers",
    "Coach Cort",
    "Andrew Cortellessa",
    "Etobicoke personal trainers",
    "fitness coaches Etobicoke",
    "HYROX trainers Toronto",
  ],
  alternates: {
    canonical: "https://coachcort.com/team",
  },
  openGraph: {
    title: "Our Trainers - Cort Fitness Etobicoke",
    description: "Meet the dedicated trainers at Cort Fitness. Our experienced personal trainers, coaches, and specialists are committed to helping you achieve your fitness goals.",
    url: "https://coachcort.com/team",
    images: ["https://res.cloudinary.com/dngpzsztf/image/upload/q_auto,f_auto/coach-cort/Andrew-Cortellessa.jpg"],
  },
}

const teamJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Andrew Cortellessa",
    alternateName: "Coach Cort",
    jobTitle: "Owner & Personal Trainer",
    worksFor: {
      "@type": "SportsActivityLocation",
      name: "Cort Fitness",
      url: "https://coachcort.com",
    },
    description: "Andrew is a personal trainer based in Etobicoke with years of experience helping clients build muscle, lose fat, and achieve their fitness goals. His 1-on-1 roster is currently full — train with Andrew in his group classes.",
    image: "https://res.cloudinary.com/dngpzsztf/image/upload/q_auto,f_auto/coach-cort/Andrew-Cortellessa.jpg",
    sameAs: [
      "https://www.instagram.com/cortfitnesstraining",
      "https://www.youtube.com/@cortfitness",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Taya Smith",
    jobTitle: "Personal Trainer & Nutrition Coach",
    worksFor: {
      "@type": "SportsActivityLocation",
      name: "Cort Fitness",
    },
    description: "Taya is a certified personal trainer and holistic nutrition coach dedicated to helping clients develop a healthy relationship with food, fitness, and their bodies.",
    image: "https://res.cloudinary.com/dngpzsztf/image/upload/q_auto,f_auto/coach-cort/Taya-Smith.jpg",
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Victoria Di Cicco",
    jobTitle: "Personal Trainer & Strength Coach",
    worksFor: {
      "@type": "SportsActivityLocation",
      name: "Cort Fitness",
    },
    description: "Victoria has over 13 years in fitness and health, blending biomechanics, strength training, and functional performance to help clients move well for life, prevent injuries, and build strength with longevity at the core.",
    image: "https://res.cloudinary.com/dngpzsztf/image/upload/q_auto,f_auto/coach-cort/Victoria-Di-Cicco.jpg",
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Joseph El-Achhab",
    jobTitle: "Yoga, HIIT & Pilates Instructor",
    worksFor: {
      "@type": "SportsActivityLocation",
      name: "Cort Fitness",
    },
    description: "Joe is a yoga, handstand, arm-balance, and HIIT Pilates instructor with a passion for guiding people in movement since 2021.",
    image: "https://res.cloudinary.com/dngpzsztf/image/upload/q_auto,f_auto/coach-cort/Joseph-El-Achhab.jpg",
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Chelsie Grant",
    jobTitle: "Personal Trainer & Hybrid Performance Coach",
    worksFor: {
      "@type": "SportsActivityLocation",
      name: "Cort Fitness",
      url: "https://coachcort.com",
    },
    description:
      "Chelsie is a Certified Personal Trainer and hybrid performance coach who helps people build strength, improve performance, and achieve meaningful fitness goals through individualized coaching.",
    image: "https://coachcort.com/chelsie-grant.jpg",
    award: [
      "2x DEKA Elite World Champion",
      "7× DEKA Elite World Podium Finisher",
      "12× HYROX Finisher",
      "Former Collegiate Rugby Player – York University",
      "Former Junior Women's Hockey Player – KW Rangers",
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        name: "Certified Personal Trainer (CPT)",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "Spartan DEKA Fitness Education Workshop",
      },
      {
        "@type": "EducationalOccupationalCredential",
        name: "HYROX365 Foundation Course – HYROX Ready",
      },
    ],
  },
]

export default function TeamPage() {
  return (
    <main className="min-h-screen">
      {teamJsonLd.map((person, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      ))}
      <Header />
      <div className="pt-32">
        <Team />
      </div>
      <Footer />
    </main>
  )
}
