"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { AnimatedSection } from "./animated-section"

const TechIcon = ({ name, className = "w-6 h-6" }: { name: string; className?: string }) => {
  // mapping between skill names and image paths in /public
  const iconPaths: { [key: string]: string } = {
    Solidity: "/Solidity.svg",
    Rust: "/rust.svg",
    Golang: "/golang.svg",
    JavaScript: "/javascript.svg",
    Python: "/python.svg",
    "C++": "/c++.svg",
    Ethereum: "/ethereum.svg",
    Solana: "/solana.svg",
    "EVM-compatible Chains": "/ethereum.svg",
    "Hyperledger Fabric": "/hyperledgerfabric.png",
    Hardhat: "/Hardhat.svg",
    Foundry: "/foundry.png",
    "Anchor (Solana)": "/anchor.png",
    "Ethers.js": "/ethers.svg",
    "Web3.js": "/web3.svg",
    "React.js": "/react-js.svg",
    TailwindCSS: "/tailwindcss.svg",
    "Redux Toolkit": "/redux.svg",
    RainbowKit: "/rainbow-48.png",
    "Node.js": "/Node.js.svg",
    "Express.js": "/Express.svg",
    Infura: "/infura.png",
    Alchemy: "/alchemy.jpeg",
    MongoDB: "/MongoDB.svg",
    MySQL: "/MySQL.svg",
    IPFS: "/ipfs.png",
    "Git & GitHub": "/Github.svg",
    "Foundry (Forge)": "/foundry.png",
    "Anchor CLI": "/anchor.png",
    Docker: "/Docker.svg",
    Postman: "/Postman.svg",
    Vercel: "/Vercel.svg",
    AWS: "/AWS.svg",
    PostgreSQL: "/postgresql.svg",
    "Socket.io": "/Socket.io.svg",
    TypeScript: "/TypeScript.svg",
    "Next.js": "/Next.js.svg",
    "RESTful APIs": "/rest-api.svg",
    GraphQL: "/GraphQL.svg",
  }

  const iconPath = iconPaths[name]

  if (iconPath) {
    return (
      <Image
        src={iconPath}
        alt={name}
        width={24}
        height={24}
        className={className}
      />
    )
  }

  // fallback if no icon exists
  return (
    <div className={`${className} rounded bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-xs font-bold text-white`}>
      {name.charAt(0)}
    </div>
  )
}

export default TechIcon


const skillCategories = [
  {
    category: "Frontend Technologies",
    skills: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 85 },
      { name: "TailwindCSS", level: 90 },
      { name: "Redux Toolkit", level: 85 },
    ],
  },
  {
    category: "Backend Technologies",
    skills: [
      { name: "Node.js", level: 92 },
      { name: "Express.js", level: 90 },
      { name: "RESTful APIs", level: 95 },
      { name: "GraphQL", level: 80 },
    ],
  },
  {
    category: "Languages",
    skills: [
      { name: "JavaScript", level: 95 },
      { name: "TypeScript", level: 88 },
      { name: "Python", level: 80 },
    ],
  },
  {
    category: "Databases & ORMs",
    skills: [
      { name: "MongoDB", level: 92 },
      { name: "MySQL", level: 95 },
      { name: "PostgreSQL", level: 85 },
    ],
  },
  {
    category: "Cloud & Deployment",
    skills: [
      { name: "AWS", level: 80 },
      { name: "Vercel", level: 90 },
      { name: "Docker", level: 85 },
    ],
  },
  {
    category: "Tools & Testing",
    skills: [
      { name: "Git & GitHub", level: 95 },
      { name: "Postman", level: 90 },
      { name: "Socket.io", level: 88 },
    ],
  },
]

export function SkillsSection() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <AnimatedSection direction="up" delay={0}>
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-secondary via-primary to-secondary bg-clip-text text-transparent">
              Technical Expertise
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Mastered 25+ technologies across full stack development, cloud infrastructure, and modern web architectures
            </p>
            <div className="flex justify-center">
              <div className="w-24 h-1 bg-gradient-to-r from-secondary to-primary rounded-full glow"></div>
            </div>
          </div>
        </AnimatedSection>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <AnimatedSection 
              key={category.category}
              direction="up" 
              delay={categoryIndex * 200}
              className="space-y-6 floating"
            >
              <div className="text-center lg:text-left">
                <h3 className="text-xl font-bold text-primary mb-4 flex items-center justify-center lg:justify-start gap-3">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-r from-primary to-secondary pulse-node"></div>
                  {category.category}
                </h3>
                <div className="w-16 h-0.5 bg-gradient-to-r from-primary to-secondary mx-auto lg:mx-0 rounded-full"></div>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skill.name}
                    className="group relative p-4 rounded-xl border border-border/30 bg-card/40 backdrop-blur-sm hover:border-primary/60 hover:bg-card/60 transition-all duration-300 cursor-pointer"
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-shrink-0 p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                          <TechIcon name={skill.name} className="w-5 h-5 text-primary" />
                        </div>
                        <span className="font-semibold text-foreground text-sm">{skill.name}</span>
                      </div>
                      <Badge
                        variant="outline"
                        className={`text-xs font-medium transition-all duration-300 ${
                          hoveredSkill === skill.name
                            ? "border-primary text-primary bg-primary/10 glow"
                            : "border-muted-foreground/40 text-muted-foreground"
                        }`}
                      >
                        {skill.level}%
                      </Badge>
                    </div>

                    {/* Skill Progress Bar */}
                    <div className="w-full bg-muted/20 rounded-full h-2.5 overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r from-primary via-secondary to-primary rounded-full transition-all duration-1000 ease-out ${
                          hoveredSkill === skill.name ? "glow" : ""
                        }`}
                        style={{
                          width: `${skill.level}%`,
                          animationDelay: `${skillIndex * 0.1}s`,
                        }}
                      ></div>
                    </div>

                    {/* Hover Glow Effect */}
                    {hoveredSkill === skill.name && (
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl pointer-events-none"></div>
                    )}
                  </div>
                ))}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
