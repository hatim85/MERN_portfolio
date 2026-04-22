"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AnimatedSection } from "./animated-section"
import { useEffect, useState } from "react"

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4">
      <div className="text-center space-y-8 max-w-4xl mx-auto">
        {/* Status Badge */}
        <AnimatedSection direction="down" delay={0}>
          <Badge variant="outline" className="border-primary/50 text-primary glow floating">
            🚀 Available for MERN Stack Projects
          </Badge>
        </AnimatedSection>

        {/* Main Heading */}
        <AnimatedSection direction="up" delay={200}>
          <div className="space-y-4">
            <h1 className={`text-6xl md:text-8xl font-bold bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent transition-all duration-1000 ${
              isLoaded ? "animate-pulse" : "opacity-0 translate-y-8"
            }`}>
              Hatim Unwala
            </h1>
            <h2 className={`text-2xl md:text-4xl font-semibold text-muted-foreground transition-all duration-1000 delay-300 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}>
              MERN Stack Developer
            </h2>
          </div>
        </AnimatedSection>

        <AnimatedSection direction="up" delay={600}>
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

        {/* <div className="flex flex-wrap justify-center gap-4 pt-8">
          {["Solidity", "Rust", "React", "Hyperledger", "Vara Network", "Solana"].map((tech) => (
            <Badge key={tech} variant="secondary" className="px-4 py-2 glow">
              {tech}
            </Badge>
          ))}
        </div> */}

        {/* CTA Buttons */}
        <AnimatedSection direction="up" delay={800}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button size="lg" className="glow cursor-pointer" onClick={() => document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" })}>
              View Skills
            </Button>
            <Button variant="outline" size="lg" className="border-primary/50 text-foreground cursor-pointer" onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
              Contact Me
            </Button>
          </div>
        </AnimatedSection>

        {/* Scroll Indicator */}
        <AnimatedSection direction="up" delay={1000}>
          <div className="absolute left-1/2 transform -translate-x-1/2 floating">
            <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
              <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
