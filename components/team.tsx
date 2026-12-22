"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

type TeamMember = {
  name: string
  role: string
  image: string
  bio: string
  availability?: string
  availabilityLink?: string
  details?: { heading: string; items: string[] }[]
}

const teamMembers: TeamMember[] = [
  {
    name: "Andrew Cortellessa",
    role: "Owner & Personal Trainer",
    image: "https://res.cloudinary.com/dngpzsztf/image/upload/q_auto,f_auto/coach-cort/Andrew-Cortellessa.jpg",
    bio: "Build muscle, lose fat, and learn how to keep it off. Andrew is a personal trainer based in Etobicoke with years of experience helping clients achieve their fitness goals. His 1-on-1 roster is currently full, but you can train with Andrew in his group classes.",
    availability: "Not accepting 1-on-1 clients — train with Andrew in group classes",
    availabilityLink: "/schedule",
  },
  {
    name: "Taya Smith",
    role: "Personal Trainer",
    image: "https://res.cloudinary.com/dngpzsztf/image/upload/q_auto,f_auto/coach-cort/Taya-Smith.jpg",
    bio: "Taya is a certified personal trainer and holistic nutrition coach dedicated to helping clients develop a healthy relationship with food, fitness, and their bodies.",
  },
  {
    name: "Victoria Di Cicco",
    role: "Personal Trainer",
    image: "https://res.cloudinary.com/dngpzsztf/image/upload/q_auto,f_auto/coach-cort/Victoria-Di-Cicco.jpg",
    bio: "With over 13 years in fitness and health, Victoria blends biomechanics, strength training, and functional performance to take clients from pain to function, and function to strength. A passionate advocate for women's fitness, she helps clients of all ages build confidence through capability.",
  },
  {
    name: "Joseph El-Achhab",
    role: "Yoga, HIIT & Pilates Instructor",
    image: "https://res.cloudinary.com/dngpzsztf/image/upload/q_auto,f_auto/coach-cort/Joseph-El-Achhab.jpg",
    bio: "Joe is a yoga, handstand, arm-balance, and HIIT Pilates instructor with a passion for guiding people in movement since 2021.",
    availability: "Not accepting 1-on-1 clients",
  },
  {
    name: "Chelsie Grant",
    role: "Personal Trainer",
    image: "/Chelsie-Grant.jpg",
    bio: "Chelsie is a Certified Personal Trainer and hybrid performance coach who helps people build strength, improve performance, and achieve meaningful fitness goals through individualized coaching.",
    details: [
      {
        heading: "Athletic Experience",
        items: [
          "2x DEKA Elite World Champion",
          "7× DEKA Elite World Podium Finisher",
          "12× HYROX Finisher",
          "Former Collegiate Rugby Player – York University",
          "Former Junior Women's Hockey Player – KW Rangers",
        ],
      },
      {
        heading: "Professional Credentials",
        items: [
          "Certified Personal Trainer (CPT)",
          "Spartan DEKA Fitness Education Workshop",
          "HYROX365 Foundation Course – HYROX Ready",
        ],
      },
    ],
  },
]

export function Team() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section id="team" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Meet Our <span className="text-primary">Team</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our dedicated staff brings experience, passion, and expertise to help you and your family achieve your goals
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-200 via-slate-100 to-emerald-100 p-[2px] transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 w-full sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)] ${
                hoveredIndex !== null && hoveredIndex !== index ? "blur-[1px] opacity-70" : ""
              }`}
            >
              <div className="relative h-full bg-white rounded-3xl overflow-hidden">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-white/90 text-sm leading-relaxed">{member.bio}</p>
                  </div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
                  <p className="text-primary font-medium text-sm">{member.role}</p>
                  {member.details && (
                    <div className="mt-4 space-y-3 text-left">
                      {member.details.map((section) => (
                        <div key={section.heading}>
                          <p className="text-xs font-semibold uppercase tracking-wide text-foreground mb-1">
                            {section.heading}
                          </p>
                          <ul className="space-y-1">
                            {section.items.map((item) => (
                              <li key={item} className="text-xs text-muted-foreground leading-relaxed">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                  {member.availability &&
                    (member.availabilityLink ? (
                      <Link
                        href={member.availabilityLink}
                        className="mt-2 inline-block text-xs text-muted-foreground underline underline-offset-2 hover:text-primary"
                      >
                        {member.availability}
                      </Link>
                    ) : (
                      <p className="mt-2 text-xs text-muted-foreground">{member.availability}</p>
                    ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
