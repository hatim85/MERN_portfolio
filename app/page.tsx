import { ThreeScene } from "@/components/three-scene"
import { HeroSection } from "@/components/hero-section"
import { SkillsSection } from "@/components/skills-section"
import { TimelineSection } from "@/components/timeline-section"
import { AchievementsSection } from "@/components/achievements-section"
import { ContactSection } from "@/components/contact-section"
import { Navigation } from "@/components/navigation"

export default function Home() {
  return (
    <main className="relative">
      <ThreeScene />
      <Navigation />

      <section id="hero">
        <HeroSection />
      </section>

      <section id="skills">
        <SkillsSection />
      </section>

      <section id="achievements">
        <AchievementsSection />
      </section>

      <section id="timeline">
        <TimelineSection />
      </section>

      <section id="contact">
        <ContactSection />
      </section>
    </main>
  )
}
