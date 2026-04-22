"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { AnimatedSection } from "./animated-section"

export function AchievementsSection() {
  const achievements = [
    {
      title: "Full-Stack Web Development",
      description:
        "Specialized in building scalable MERN stack applications using MongoDB, Express.js, React, and Node.js",
      icon: "🌐",
      stats: "40+ Projects",
    },
    {
      title: "RESTful APIs & Microservices",
      description: "Developed and deployed robust APIs and integrated them into scalable architectures",
      icon: "⚡",
      stats: "20+ APIs",
    },
    {
      title: "Frontend & Backend Integration",
      description: "Built end-to-end applications with seamless frontend and backend integration",
      icon: "🧩",
      stats: "40+ Integrations",
    },
    {
      title: "Database & Cloud Expertise",
      description: "Experience with NoSQL/SQL databases, cloud deployments, and enterprise web solutions",
      icon: "☁️",
      stats: "15+ Deployments",
    },
  ]

  const certifications = [
    "Advanced Web Development Fundamentals",
    "Web Application Security Best Practices",
    "Modern React & Next.js Development",
    "Database Architecture & Optimization",
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection direction="up" delay={0}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
              Achievements & Expertise
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Proven track record in full-stack web development with focus on security, scalability, and innovation
            </p>
          </div>
        </AnimatedSection>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => (
            <AnimatedSection 
              key={index}
              direction="up" 
              delay={index * 150}
            >
              <Card className="bg-card/50 border-primary/20 hover:border-primary/50 transition-all duration-300 hover:scale-105 glow h-full">
                <CardContent className="p-6 text-center h-full flex flex-col justify-between">
                  <div>
                    <div className="text-4xl mb-4">{achievement.icon}</div>
                    <h3 className="text-lg font-semibold text-primary mb-3 line-clamp-2">{achievement.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{achievement.description}</p>
                  </div>
                  <div className="mt-auto">
                    <Badge variant="secondary" className="glow">
                      {achievement.stats}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>

        {/* Certifications */}
        <AnimatedSection direction="up" delay={600}>
          <div className="text-center">
            <h3 className="text-2xl font-bold text-primary mb-8">Certifications & Learning</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {certifications.map((cert, index) => (
                <AnimatedSection 
                  key={index}
                  direction="fade" 
                  delay={index * 100 + 800}
                >
                  <Badge variant="outline" className="px-4 py-2 border-secondary/50 text-secondary glow">
                    {cert}
                  </Badge>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
