"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AnimatedSection } from "@/components/animated-section"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { useRef, useEffect, useState } from "react"

const timelineEvents = [
  {
    year: "2025",
    title: "MERN Stack Developer at Techsteck Solutions",
    description: "Building scalable web applications, RESTful APIs, and responsive frontends",
    type: "work",
    achievements: [
      "Developed e-commerce platforms using the MERN stack",
      "Built scalable realtime chat applications with Socket.io",
      "Created comprehensive admin dashboards in React",
      "Implemented secure authentication and authorization systems",
    ],
    technologies: ["React", "Node.js", "Express", "MongoDB", "TypeScript"],
  },
  {
    year: "2024",
    title: "MERN Stack Development Internship at Techsteck Solutions",
    description: "6-month intensive internship focusing on full stack fundamentals and backend development",
    type: "work",
    achievements: [
      "Completed intensive full stack development bootcamp",
      "Built first production web applications",
      "Learned modern web protocols and architectures",
      "Contributed to open-source web projects",
    ],
    technologies: ["JavaScript", "React", "Node.js", "Express", "MongoDB", "Git", "REST APIs"],
  },
  {
    year: "2023",
    title: "Full Stack Learning Journey",
    description: "Expanded skills in modern web development frameworks and architectures",
    type: "milestone",
    achievements: [
      "Mastered frontend state management",
      "Learned scalable backend architecture",
      "Built responsive, mobile-first web applications",
      "Started contributing to web developer ecosystem",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "React", "Redux", "Tailwind CSS"],
  },
  {
    year: "2022",
    title: "Full Stack Developer",
    description: "Traditional web development experience building scalable applications",
    type: "work",
    achievements: [
      "Built responsive web applications",
      "Mastered React and Node.js ecosystem",
      "Worked with databases and APIs",
      "Learned software development best practices",
    ],
    technologies: ["React.js", "Node.js", "JavaScript", "MongoDB", "MySQL","Redux Toolkit","Express.js","TailwindCSS"],
  },
]

export function TimelineSection() {
  const { ref: timelineRef, isVisible: isTimelineVisible } = useScrollAnimation({ threshold: 0.2 })
  const [visibleEvents, setVisibleEvents] = useState<number[]>([])

  useEffect(() => {
    if (isTimelineVisible) {
      timelineEvents.forEach((_, index) => {
        setTimeout(() => {
          setVisibleEvents(prev => [...prev, index])
        }, index * 200)
      })
    }
  }, [isTimelineVisible])

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <AnimatedSection direction="up" delay={0}>
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              Journey Timeline
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From frontend development to becoming a MERN Stack expert with 40+ major full stack projects
            </p>
            <div className="flex justify-center">
              <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary rounded-full glow"></div>
            </div>
          </div>
        </AnimatedSection>

        {/* Timeline */}
        <div ref={timelineRef as React.RefObject<HTMLDivElement>} className="relative">
          {/* Timeline Line - Hidden on mobile, animated */}
          <div 
            className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary via-secondary to-primary rounded-full glow"
            style={{
              height: isTimelineVisible ? "100%" : "0%",
              transition: "height 1.5s cubic-bezier(0.4, 0, 0.2, 1) 0.5s"
            }}
          ></div>

          {/* Timeline Events */}
          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <div
                key={event.year}
                className={`relative flex items-center md:${index % 2 === 0 ? "justify-start" : "justify-end"} justify-center transition-all duration-700 ${
                  visibleEvents.includes(index) 
                    ? "opacity-100 translate-y-0" 
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                {/* Timeline Node - Hidden on mobile, animated */}
                <div 
                  className={`hidden md:block absolute left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-gradient-to-r from-primary to-secondary border-4 border-background pulse-node z-10 transition-all duration-500 ${
                    visibleEvents.includes(index) 
                      ? "scale-100 opacity-100" 
                      : "scale-0 opacity-0"
                  }`}
                  style={{ transitionDelay: `${index * 200 + 300}ms` }}
                ></div>

                {/* Event Card */}
                <Card
                  className={`w-full max-w-md border-primary/20 bg-card/80 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 glow floating ${
                    index % 2 === 0 ? "md:mr-auto md:ml-0" : "md:ml-auto md:mr-0"
                  }`}
                  style={{
                    animationDelay: `${index * 0.2}s`,
                    animationDuration: `${6 + index * 0.3}s`,
                  }}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          event.type === "work"
                            ? "border-primary/50 text-primary"
                            : event.type === "achievement"
                              ? "border-secondary/50 text-secondary"
                              : "border-accent/50 text-accent"
                        }`}
                      >
                        {event.year}
                      </Badge>
                      <div className="w-2 h-2 rounded-full bg-primary pulse-node"></div>
                    </div>
                    <CardTitle className="text-lg font-bold text-foreground">{event.title}</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground">{event.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Achievements */}
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-muted-foreground">Key Achievements:</div>
                      <ul className="space-y-1">
                        {event.achievements.map((achievement, i) => (
                          <li key={i} className="text-xs text-foreground/80 flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-muted-foreground">Technologies:</div>
                      <div className="flex flex-wrap gap-1">
                        {event.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-xs px-2 py-1">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Summary */}
        <AnimatedSection direction="up" delay={800}>
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary pulse-node">40+</div>
              <div className="text-sm text-muted-foreground">Major Projects</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-secondary pulse-node">18</div>
              <div className="text-sm text-muted-foreground">Months Experience</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-primary pulse-node">15+</div>
              <div className="text-sm text-muted-foreground">Web Technologies</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-secondary pulse-node">25+</div>
              <div className="text-sm text-muted-foreground">Technologies Mastered</div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
