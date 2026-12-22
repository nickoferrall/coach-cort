"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"

type TeamMember = {
  name: string
  role: string
  image: string
  bio: string
  athleticExperience?: string[]
  credentials?: string[]
  availability?: string
  availabilityLink?: string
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
    role: "Personal Trainer & Hybrid Performance Coach",
    image: "/chelsie-grant.jpg",
    bio: "Chelsie is a Certified Personal Trainer and hybrid performance coach who helps people build strength, improve performance, and achieve meaningful fitness goals through individualized coaching.",
    athleticExperience: [
      "2x DEKA Elite World Champion",
      "7× DEKA Elite World Podium Finisher",
      "12× HYROX Finisher",
      "Former Collegiate Rugby Player – York University",
      "Former Junior Women's Hockey Player – KW Rangers",
    ],
    credentials: [
      "Certified Personal Trainer (CPT)",
      "Spartan DEKA Fitness Education Workshop",
      "HYROX365 Foundation Course – HYROX Ready",
    ],
  },
]

export function Team() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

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

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {teamMembers.map((member, index) => {
            const isActive = activeIndex === index
            const hasDetails = Boolean(member.athleticExperience?.length || member.credentials?.length)

            return (
              <div
                key={member.name}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-200 via-slate-100 to-emerald-100 p-[2px] transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 lg:col-span-2 ${
                  index === 3 ? "lg:col-start-2" : ""
                } ${
                  index === teamMembers.length - 1
                    ? "sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-md lg:col-span-2 lg:col-start-auto lg:max-w-none"
                    : ""
                } ${
                  hoveredIndex !== null && hoveredIndex !== index ? "blur-[1px] opacity-70" : ""
                }`}
              >
                <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-white">
                  <button
                    type="button"
                    className="relative aspect-[3/4] w-full overflow-hidden text-left"
                    onClick={() => setActiveIndex(isActive ? null : index)}
                    aria-expanded={isActive}
                    aria-label={`${member.name} bio`}
                  >
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      unoptimized
                    />
                    <div
                      className={`absolute inset-0 bg-gradient-to-t from-black/95 via-black/80 to-black/50 transition-opacity duration-500 ${
                        isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                      }`}
                    />
                    <div
                      className={`absolute inset-x-0 bottom-0 max-h-full overflow-y-auto p-5 transition-transform duration-500 sm:p-6 ${
                        isActive ? "translate-y-0" : "translate-y-full group-hover:translate-y-0"
                      }`}
                    >
                      <p className="text-sm leading-relaxed text-white/90">{member.bio}</p>
                      {hasDetails && (
                        <div className="mt-4 space-y-3">
                          {member.athleticExperience && (
                            <div>
                              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/80">
                                Athletic Experience
                              </p>
                              <ul className="space-y-1 text-xs leading-relaxed text-white/85">
                                {member.athleticExperience.map((item) => (
                                  <li key={item}>{item}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {member.credentials && (
                            <div>
                              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-white/80">
                                Professional Credentials
                              </p>
                              <ul className="space-y-1 text-xs leading-relaxed text-white/85">
                                {member.credentials.map((item) => (
                                  <li key={item}>{item}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </button>
                  <div className="flex flex-1 flex-col p-6 text-center">
                    <h3 className="mb-1 text-xl font-bold text-foreground">{member.name}</h3>
                    <p className="text-sm font-medium text-primary">{member.role}</p>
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
                    {hasDetails && (
                      <div className="mt-4 space-y-3 text-left lg:hidden">
                        <p className="text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
                        {member.athleticExperience && (
                          <div>
                            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
                              Athletic Experience
                            </p>
                            <ul className="space-y-1 text-xs leading-relaxed text-muted-foreground">
                              {member.athleticExperience.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {member.credentials && (
                          <div>
                            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
                              Professional Credentials
                            </p>
                            <ul className="space-y-1 text-xs leading-relaxed text-muted-foreground">
                              {member.credentials.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
