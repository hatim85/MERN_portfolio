"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Home, User, Briefcase, Code, Award, Mail } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "skills", "achievements", "timeline", "contact"]
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false)
    }
  }

  const navItems = [
    { id: "hero", label: "Home", icon: Home },
    { id: "skills", label: "Skills", icon: Code },
    { id: "achievements", label: "Achievements", icon: Award },
    { id: "timeline", label: "Journey", icon: User },
    { id: "contact", label: "Contact", icon: Mail },
  ]

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        size="sm"
        variant="outline"
        className="fixed cursor-pointer top-4 right-4 z-50 md:hidden border-primary/50 bg-card/80 backdrop-blur-sm glow"
      >
        {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
      </Button>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex fixed left-4 top-1/2 transform -translate-y-1/2 z-40 flex-col gap-4">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id
          return (
            <Button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              size="sm"
              variant="outline"
              className={`w-12 h-12 cursor-pointer p-0 border bg-card/80 backdrop-blur-sm transition-all duration-300
                ${isActive
                  ? "border-purple-500 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.8)] scale-110"
                  : "border-primary/50 text-muted-foreground hover:shadow-[0_0_10px_rgba(168,85,247,0.5)] hover:text-purple-300 hover:scale-105"}
              `}
              title={item.label}
            >
              <Icon className="w-4 h-4" />
            </Button>
          )
        })}
      </nav>

      {/* Mobile Navigation Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="absolute top-16 right-4 bg-card border border-primary/20 rounded-lg p-4 space-y-2 glow">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id
              return (
                <Button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  variant="ghost"
                  className={`w-full cursor-pointer justify-start gap-3 transition-all duration-300
                    ${isActive
                      ? "text-purple-400 bg-purple-500/10 shadow-[0_0_10px_rgba(168,85,247,0.6)]"
                      : "hover:text-purple-300"}
                  `}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Button>
              )
            })}
          </div>
        </div>
      )}
    </>
  )
}
