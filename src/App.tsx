"use client"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Github, Instagram, Linkedin, MapPin, X } from "lucide-react"
import React, { useEffect, useState } from "react"
import { Marquee, MarqueeContent, MarqueeItem } from "@/components/ui/shadcn-io/marquee"
import { CursorProvider, CursorFollow } from "@/components/ui/shadcn-io/animated-cursor"
import { LiquidButton } from "@/components/ui/shadcn-io/liquid-button"
import { PinContainer } from "./components/ui/3d-pin"
import { Toaster, toast } from "sonner"
import { Dock, DockItem, DockIcon, DockLabel } from "@/components/ui/shadcn-io/dock"
import { TextGenerateEffect } from "./components/ui/text-generate-effect"

import ProfileImage from "@/assets/ProfileImage.png"
import Express from "@/assets/Express.png"
import GitHub from "@/assets/GItHub.png"
import GitLab from "@/assets/Gitlab.png"
import Git from "@/assets/Git-Icon-1788C.png"
import JavaScript from "@/assets/Javascript.png"
import NextJS from "@/assets/Nextjs.png"
import NPM from "@/assets/npm.png"
import Stream from "@/assets/stream-dark.png"
import MaterialUI from "@/assets/icons8-material-ui-480.png"
import NodeJS from "@/assets/icons8-nodejs-480.png"
import MongoDB from "@/assets/MongoDB.png"
import HTML5 from "@/assets/HTML5.png"
import ReactLogo from "@/assets/react.svg"
import Tailwind from "@/assets/Tailwind CSS.png"
import FIgma from "@/assets/Figma.png"
import ReduxLogo from "@/assets/Redux.png"
import Shadcn from "@/assets/shadcn-ui-seeklogo.png"
import Resume from "@/assets/Nupun_Sawant_Resume.pdf"

export default function App() {
  const [showOverlay, setShowOverlay] = useState(true)
  const [showName, setShowName] = useState(false)

  useEffect(() => {
    const overlayTimer = setTimeout(() => {
      setShowOverlay(false)
      setShowName(true)
    }, 2000)

    return () => clearTimeout(overlayTimer)
  }, [])

  const handleResumeClick = () => {
    toast.success("📄 Resume download started!")
  }

  const socialLinks = [
    { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/nupun-sawant-392203339/" },
    { name: "Github", icon: Github, url: "https://github.com/NupunSawant" },
    { name: "X", icon: X, url: "https://x.com/nupun_sawant" },
    { name: "Instagram", icon: Instagram, url: "https://www.instagram.com/nupun_sawant/" },
  ]

  const technologies = [
    { name: "Express", src: Express },
    { name: "GitHub", src: GitHub },
    { name: "Git", src: Git },
    { name: "GitLab", src: GitLab },
    { name: "JavaScript", src: JavaScript },
    { name: "NPM", src: NPM },
    { name: "Next.js", src: NextJS },
    { name: "Stream.io", src: Stream },
    { name: "Material-UI", src: MaterialUI },
    { name: "Node.js", src: NodeJS },
    { name: "MongoDB", src: MongoDB },
    { name: "HTML5", src: HTML5 },
    { name: "React", src: ReactLogo },
    { name: "Tailwind", src: Tailwind },
    { name: "Figma", src: FIgma },
    { name: "Redux", src: ReduxLogo },
    { name: "Shadcn", src: Shadcn },
  ]

  const projects = [
    {
      title: "Ecommerce Website",
      description:
        "Full-stack ECommerce app with product listings, cart, checkout, and admin management — built using the MERN stack.",
      titles: "My Store",
      href: "https://github.com/NupunSawant/CollegeProject",
      glow: "hover:shadow-[0_0_20px_rgba(168,85,247,0.6)]",
    },
    {
      title: "Cake-Shop-Website",
      description:
        "A delightful cake shop website designed to showcase sweet treats with an elegant UI, smooth navigation, and a user-friendly order experience.",
      titles: "Cake Shop",
      href: "https://github.com/NupunSawant/Cake-Shop-Website",
      glow: "hover:shadow-[0_0_20px_rgba(236,72,153,0.6)]",
    },
    {
      title: "Virtue Meet",
      description:
        "Real-time video conferencing app with features like multi-user video calls, screen sharing, and smooth UI — built using Next.js.",
      titles: "Virtue Meet",
      href: "https://github.com/NupunSawant/Virtue-Meet",
      glow: "hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]",
    },
    {
      title: "Streamify",
      description:
        "Real-time video calling and chat app with seamless communication and responsive UI.",
      titles: "Streamify",
      href: "https://github.com/NupunSawant/Streamify-Chat-Video-Application",
      glow: "hover:shadow-[0_0_20px_rgba(34,197,94,0.6)]",
    },
  ]

  const BRAND_NEON: Record<string, string> = {
    react: "#61DBFB",
    mongodb: "#4DB33D",
    javascript: "#F7DF1E",
    "node.js": "#3C873A",
    html5: "#E34F26",
    tailwind: "#38BDF8",
    redux: "#764ABC",
    figma: "#F24E1E",
    github: "#ffffff",
    gitlab: "#E24329",
    git: "#F1502F",
    "material-ui": "#007FFF",
    "next.js": "#000000",
    "stream.io": "#0064FF",
    npm: "#CB3837",
    shadcn: "#000000",
    express: "#808080",
    linkedin: "#0A66C2",
    twitter: "#1DA1F2",
    instagram: "#E4405F",
  }

  const getNeon = (name?: string): string => {
    if (!name) return "#00f7ff"
    const key = name.toLowerCase().replace(/\s+/g, "")
    return BRAND_NEON[key] || "#00f7ff"
  }

  return (
    <CursorProvider>
      <div className="relative w-full min-h-screen overflow-x-hidden text-white bg-black custom-scrollbar">
        <div className="p-8 pb-32">
          {/* === Header === */}
          <div className="flex flex-col items-start gap-6 mb-6 sm:items-center sm:text-center md:flex-row md:items-center md:gap-8 md:text-left">
            <Avatar className="w-24 h-24">
              <AvatarImage src={ProfileImage} alt="Profile" />
              <AvatarFallback className="text-xl text-white bg-gray-600">NS</AvatarFallback>
            </Avatar>
            <div className="flex flex-col justify-center text-left sm:text-center md:text-left">
              {showName && (
                <TextGenerateEffect
                  words="Hey, I'm Nupun Sawant"
                  className="text-2xl font-bold"
                  filter={true}
                  duration={0.6}
                />
              )}
              <div className="flex items-center justify-start gap-2 mt-2 sm:justify-center md:justify-start">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="text-lg text-gray-400">Mumbai, India</span>
              </div>
            </div>
          </div>

          {/* === About Me === */}
          <section className="mb-12 section-fade section-delay-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-8 rounded bg-gradient-to-r from-blue-500 to-purple-500" />
              <h2 className="text-lg font-semibold text-gray-400">About Me</h2>
              <Separator className="flex-1 bg-gray-500" />
            </div>

            {/* Timeline layout */}
            <div className="relative flex flex-col pl-6 space-y-10 border-l-2 border-gray-700">
              <div className="relative">
                <div className="absolute flex items-center justify-center w-6 h-6 rounded-full shadow-md -left-9 bg-gradient-to-r from-blue-500 to-purple-500 shadow-blue-500/40"></div>
                <h3 className="text-xl font-semibold text-white">🎓 Education</h3>
                <p className="mt-2 text-gray-300">
                  I’m pursuing <span className="font-semibold text-blue-400">MCA</span>, building strong
                  foundations in computer science while exploring real-world applications.
                </p>
              </div>

              <div className="relative">
                <div className="absolute flex items-center justify-center w-6 h-6 rounded-full shadow-md -left-9 bg-gradient-to-r from-green-500 to-teal-500 shadow-green-500/40"></div>
                <h3 className="text-xl font-semibold text-white">💻 Developer</h3>
                <p className="mt-2 text-gray-300">
                  Passionate <span className="font-semibold text-purple-400">full-stack web developer</span> skilled in the{" "}
                  <span className="text-green-400">MERN stack</span> (MongoDB, Express.js, React, Node.js), building responsive and user-friendly apps.
                </p>
              </div>

              <div className="relative">
                <div className="absolute flex items-center justify-center w-6 h-6 rounded-full shadow-md -left-9 bg-gradient-to-r from-pink-500 to-red-500 shadow-pink-500/40"></div>
                <h3 className="text-xl font-semibold text-white">✨ Interests</h3>
                <p className="mt-2 text-gray-300">
                  Exploring <span className="text-yellow-400">new technologies</span>, UI/UX design, and cloud solutions.
                  I love experimenting with modern tools that make apps more interactive and scalable.
                </p>
              </div>

              <div className="relative">
                <div className="absolute flex items-center justify-center w-6 h-6 rounded-full shadow-md -left-9 bg-gradient-to-r from-orange-500 to-yellow-500 shadow-orange-500/40"></div>
                <h3 className="text-xl font-semibold text-white">🚀 Goals</h3>
                <p className="mt-2 text-gray-300">
                  To become a <span className="font-semibold text-indigo-400">skilled software engineer</span>,
                  contribute to impactful projects, and keep learning continuously.
                </p>
              </div>
            </div>
          </section>

          {/* === Technologies === */}
          <section className="mb-6 section-fade section-delay-2">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-8 rounded w-28 bg-gradient-to-r from-green-500 to-blue-500" />
              <h2 className="text-lg font-semibold text-gray-400">Technologies</h2>
              <Separator className="flex-1 bg-gray-500" />
            </div>
            <Marquee className="py-6">
              <MarqueeContent>
                {technologies.map((tech, i) => {
                  const neon = getNeon(tech.name)
                  return (
                    <MarqueeItem key={i} className="flex flex-col items-center mx-6 w-28">
                      <div
                        className="flex items-center justify-center w-20 h-20 transition-all bg-gray-100 rounded-xl hover:scale-110"
                        style={{ boxShadow: "0 0 0px transparent" }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.boxShadow = `0 0 20px ${neon}, 0 0 40px ${neon}`
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.boxShadow = "0 0 0px transparent"
                        }}
                      >
                        <img src={tech.src} alt={tech.name} className="object-contain w-12 h-12" />
                      </div>
                      <span className="mt-2 text-xs text-gray-400">{tech.name}</span>
                    </MarqueeItem>
                  )
                })}
              </MarqueeContent>
            </Marquee>
          </section>

          {/* === Projects === */}
          <section className="mb-24 section-fade section-delay-3">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-20 h-8 rounded bg-gradient-to-r from-purple-500 to-pink-500" />
              <h2 className="text-lg font-semibold text-gray-400">Projects</h2>
              <Separator className="flex-1 bg-gray-500" />
            </div>
            <div className="grid grid-cols-1 gap-8 mt-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {projects.map((project, index) => (
                <PinContainer key={index} title={project.titles} href={project.href}>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block no-underline"
                    onClick={() => toast.info(`🔗 Opening ${project.title}`)}
                  >
                    <div
                      className={`relative rounded-xl p-[2px] animate-pulse-glow ${
                        index === 0
                          ? "bg-gradient-to-r from-purple-500 to-pink-500"
                          : index === 1
                          ? "bg-gradient-to-r from-pink-500 to-rose-500"
                          : index === 2
                          ? "bg-gradient-to-r from-blue-500 to-cyan-500"
                          : "bg-gradient-to-r from-green-500 to-emerald-500"
                      }`}
                    >
                      <Card
                        className={`bg-[#1e1e22] rounded-xl aspect-square min-h-[320px] flex hover:scale-105 transition-transform duration-300 ${project.glow}`}
                      >
                        <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                          <h3 className="mb-4 text-xl font-bold text-white">{project.title}</h3>
                          <p className="text-sm leading-relaxed text-gray-300">{project.description}</p>
                        </CardContent>
                      </Card>
                    </div>
                  </a>
                </PinContainer>
              ))}
            </div>
          </section>

          {/* === Resume === */}
          <section className="mt-16 section-fade section-delay-4">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-20 h-8 rounded bg-gradient-to-r from-orange-500 to-red-500" />
              <h2 className="text-lg font-semibold text-gray-400">Resume</h2>
              <Separator className="flex-1 bg-gray-500" />
            </div>
            <div className="flex flex-col items-start gap-3 sm:items-center sm:text-center md:items-start md:text-left">
              <a
                href={Resume}
                download="Nupun-Sawant-Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleResumeClick}
              >
                <LiquidButton size="lg" variant="default">
                  <span className="font-semibold text-md">Download Resume</span>
                </LiquidButton>
              </a>
              <p className="max-w-lg text-gray-400 text-md">Click to download my resume instantly.</p>
            </div>
          </section>
        </div>

        {/* === Social Dock === */}
        <Dock className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 
          bg-gradient-to-r from-gray-800/70 to-gray-900/30 
          backdrop-blur-md rounded-2xl px-6 py-3 border border-white/10 shadow-[0_0_25px_rgba(0,0,0,0.5)]">
          {socialLinks.map((social) => {
            const neon = getNeon(social.name)
            return (
              <DockItem key={social.name}>
                <DockLabel>{social.name}</DockLabel>
                <DockIcon>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 transition-all duration-300 rounded-full"
                    style={{ boxShadow: "0 0 0px transparent" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = `0 0 12px ${neon}, 0 0 24px ${neon}`
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = "0 0 0px transparent"
                    }}
                  >
                    <social.icon className="w-6 h-6 text-white" />
                  </a>
                </DockIcon>
              </DockItem>
            )
          })}
        </Dock>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 w-full h-16 pointer-events-none bg-gradient-to-t from-black to-transparent" />

        {/* Cursor */}
        <CursorFollow />

        {/* Toaster */}
        <Toaster richColors position="bottom-right" />

        {/* Page Load Blur Overlay */}
        {showOverlay && (
          <div className="fixed inset-0 z-[999] pointer-events-none animate-page-reveal bg-black/40 backdrop-blur-[12px]" />
        )}
      </div>
    </CursorProvider>
  )
}
