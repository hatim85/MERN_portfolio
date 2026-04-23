"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, Download, Send, ExternalLink } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { AnimatedSection } from "./animated-section"
import emailjs from "@emailjs/browser"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Check if environment variables are configured
    if (!process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 
        !process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 
        !process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY) {
      toast({
        title: "Configuration Error",
        description: "Email service is not configured. Please contact me directly.",
        variant: "destructive",
      })
      setIsSubmitting(false)
      return
    }

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      )

      toast({
        title: "Message Sent!",
        description: "Thank you for reaching out. I'll get back to you soon!",
      })

      setFormData({ name: "", email: "", subject: "", message: "" })
    } catch (error) {
      console.error("EmailJS error:", error)
      toast({
        title: "Error",
        description: "Something went wrong while sending your message.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const downloadResume = () => {
    // Create a mock resume download
    const link = document.createElement("a")
    link.href = "/Hatim-Resume-MERN.pdf" // This would be the actual resume file
    link.download = "Hatim-Resume-MERN.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    toast({
      title: "Resume Download",
      description: "Resume download initiated. Please check your downloads folder.",
    })
  }

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "devconnect.hatim@gmail.com",
      href: "devconnect.hatim@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9316402819",
      href: "tel:+919316402819",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Ahmedabad, Gujarat, India",
      href: "#",
    },
  ]

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      href: "https://github.com/hatim85",
      username: "@hatim-unwala",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/hatim-unwala-330245303/",
      username: "Hatim Unwala",
    },
    {
      icon: Twitter,
      label: "Twitter",
      href: "https://twitter.com/Hatim5873293317",
      username: "@hatim_unwala",
    },
  ]

  return (
    <section className="py-20 px-4" id="contact">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <AnimatedSection direction="up" delay={0}>
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-secondary via-primary to-secondary bg-clip-text text-transparent">
              Let's Connect
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ready to collaborate on innovative full stack solutions? Let's discuss your web development needs.
            </p>
            <div className="flex justify-center">
              <div className="w-24 h-1 bg-gradient-to-r from-secondary to-primary rounded-full glow"></div>
            </div>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <AnimatedSection direction="left" delay={200}>
            <div className="space-y-8">
              <Card className="border-primary/20 bg-card/80 backdrop-blur-sm glow">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-primary">Get In Touch</CardTitle>
                <CardDescription>
                  Open to freelance projects, architecture consultations, and full-time web development opportunities.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Contact Info */}
                <div className="space-y-4">
                  {contactInfo.map((contact, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-3 rounded-lg hover:bg-primary/5 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                        <contact.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{contact.label}</p>
                        <a href={contact.href} className="text-foreground hover:text-primary transition-colors">
                          {contact.value}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Resume Download */}
                <div className="pt-4 border-t border-border/50">
                  <Button onClick={downloadResume} className="w-full cursor-pointer glow" size="lg">
                    <Download className="w-4 h-4 mr-2" />
                    Download Resume
                  </Button>
                </div>

                {/* Social Links */}
                <div className="pt-4 border-t border-border/50">
                  <p className="text-sm text-muted-foreground mb-4">Follow me on social media</p>
                  <div className="flex gap-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 p-2 rounded-lg border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all group"
                      >
                        <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                        <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
            </div>
          </AnimatedSection>

          {/* Contact Form */}
          <AnimatedSection direction="right" delay={400}>
            <Card className="border-primary/20 bg-card/80 backdrop-blur-sm glow">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-primary">Send Message</CardTitle>
              <CardDescription>
                Have a project or startup idea? Let's bring it to life together.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Input
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="bg-background/50 border-border/50 focus:border-primary"
                    />
                  </div>
                  <div>
                    <Input
                      name="email"
                      type="email"
                      placeholder="Your Email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="bg-background/50 border-border/50 focus:border-primary"
                    />
                  </div>
                </div>

                <Input
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="bg-background/50 border-border/50 focus:border-primary"
                />

                <Textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="bg-background/50 border-border/50 focus:border-primary resize-none"
                />

                <Button type="submit" disabled={isSubmitting} className="w-full cursor-pointer glow" size="lg">
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 mr-2 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
          </AnimatedSection>
        </div>

        {/* Availability Status */}
        <AnimatedSection direction="up" delay={600}>
          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20 border border-green-500/30">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm text-green-400 font-medium">Available for new projects</span>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
