import React, { useState } from "react";
import { motion } from "framer-motion";
import { ContainerScroll } from "./ui/container-scroll-animation";
import { SimpleParticles } from "./ui/simple-particles";
import { FloatingDock } from "./ui/floating-dock";

import { CardContainer, CardBody, CardItem } from "./ui/3d-card";
import { InfiniteScroll } from "./ui/infinite-scroll";
import AllProjectsPage from "./AllProjectsPage";
import ContactPage from "./ContactPage";
import {
  IconHome,
  IconUser,
  IconBriefcase,
  IconMail,
  IconCode,
} from "@tabler/icons-react";

const SimplePortfolio = () => {
  const [currentView, setCurrentView] = useState<
    "home" | "projects" | "contact"
  >("home");

  const projects = [
    {
      title: "ERP System for College",
      description:
        "Django-based Smart Campus Management System with attendance, food pre-ordering, campus resources, and make-up class management. Includes AI face-recognition attendance using OpenCV, admin dashboards, Excel export, and real-time analytics.",
      tech: ["Django", "Python", "OpenCV", "face_recognition", "Excel"],
      image: "/erp_college.jpg",
      liveUrl: "https://github.com/mynkpandey",
      githubUrl: "https://github.com/mynkpandey",
    },
    {
      title: "Learnova",
      description:
        "An innovative AI-powered learning platform offering personalized educational paths, interactive quizzes, and dynamic progress tracking to elevate the student experience.",
      tech: ["React", "Node.js", "AI Integration", "MongoDB"],
      image: "/Learnova.jpg",
      liveUrl: "https://github.com/mynkpandey/learnova",
      githubUrl: "https://github.com/mynkpandey/learnova",
    },
    {
      title: "mynkpandey Portfolio",
      description:
        "My personal developer portfolio website featuring a dark, futuristic design, 3D interactive elements, and an animated particle background. Built with Next.js and Tailwind CSS.",
      tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
      image: "/mynkpandey.png",
      liveUrl: "https://github.com/mynkpandey/mynkpandey",
      githubUrl: "https://github.com/mynkpandey/mynkpandey",
    },
    {
      title: "Premium E-Commerce Website",
      description:
        "A full-featured modern e-commerce platform with a beautiful, fully responsive UI. Features include product categorization, shopping cart functionality, and seamless user experience.",
      tech: ["React", "TypeScript", "Tailwind CSS"],
      image:
        "/ecommerce_site.jpg",
      liveUrl: "https://github.com/mynkpandey",
      githubUrl: "https://github.com/mynkpandey",
    },
  ];

  const navItems = [
    {
      title: "Home",
      icon: (
        <IconHome className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "#home",
      onClick: () => {
        setCurrentView("home");
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }, 100);
      },
    },
    {
      title: "About",
      icon: (
        <IconUser className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "#about",
      onClick: () => {
        setCurrentView("home");
        setTimeout(() => {
          document
            .getElementById("about")
            ?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      },
    },
    {
      title: "Skills",
      icon: (
        <IconCode className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "#skills",
      onClick: () => {
        setCurrentView("home");
        setTimeout(() => {
          document
            .getElementById("skills")
            ?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      },
    },
    {
      title: "Projects",
      icon: (
        <IconBriefcase className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "#projects",
      onClick: () => {
        setCurrentView("home");
        setTimeout(() => {
          document
            .getElementById("projects")
            ?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      },
    },
    {
      title: "Contact",
      icon: (
        <IconMail className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "#contact",
      onClick: () => setCurrentView("contact"),
    },
  ];

  // Show only Home button when not on home view
  const displayNavItems = currentView === "home" ? navItems : [navItems[0]];

  return (
    <>
      {currentView === "home" && (
        <div className="min-h-screen relative bg-black">
          <SimpleParticles />
          <div className="min-h-screen text-white relative z-10 w-full pb-20 md:pb-4">
            {/* Hero Section - Frame 1 with Container Scroll */}
            <section id="home" className="pt-8 relative z-10">
              <ContainerScroll
                titleComponent={
                  <div className="space-y-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                      className="space-y-2"
                    >
                      <p className="text-gray-400 text-sm tracking-widest uppercase font-plain-light">
                        AI/ML Developer & Software Engineer
                      </p>
                      <h1 className="text-6xl md:text-8xl font-plain-light tracking-tight text-white">
                        Mayank
                        <br />
                        Pandey
                      </h1>
                    </motion.div>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="text-gray-400 text-lg max-w-2xl mx-auto font-silk-light"
                    >
                      I build intelligent systems and data-driven applications
                      using AI/ML and modern technologies. Transforming complex
                      problems into elegant, impactful solutions.
                    </motion.p>
                  </div>
                }
              >
                {/* GitHub README Profile Layout */}
                <div className="h-full w-full bg-[#0d1117] rounded-2xl overflow-hidden">
                  <div className="h-full overflow-y-auto p-6 md:p-8">
                    <div className="max-w-4xl mx-auto space-y-6">
                      {/* Header Section */}
                      <div className="text-center space-y-3">
                        <h1 className="text-3xl md:text-4xl font-plain text-white">
                          Hi, I'm Mayank Pandey 👋
                        </h1>
                        <h3 className="text-lg md:text-xl text-gray-300 font-silk-light">
                          💻 AI/ML Developer | 🎓 LPU Student | 📍 India
                        </h3>

                        {/* Badge & CV */}
                        <div className="flex justify-center gap-3">
                          <div className="bg-green-500 text-black px-3 py-1.5 rounded-lg font-plain text-xs flex items-center">
                            ▲ MAYANK PANDEY - AI/ML DEVELOPER
                          </div>
                          <a
                            href="/12306009MayankPandey.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#161b22] border border-gray-700 hover:border-blue-500 hover:text-blue-400 text-gray-300 px-3 py-1.5 rounded-lg font-plain text-xs transition-colors flex items-center gap-1.5"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            Download CV
                          </a>
                        </div>

                        {/* Typing Animation Placeholder */}
                        <div className="bg-gray-800 rounded-lg p-3 inline-block">
                          <div className="text-green-400 font-mono text-sm">
                            <span className="animate-pulse">
                              Code = Creativity + Logic
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* About Me Section */}
                      <div className="bg-[#161b22] rounded-lg p-4 border border-gray-700/30">
                        <h3 className="text-lg font-plain text-white mb-3">
                          🧠 About Me
                        </h3>
                        <ul className="space-y-2 text-gray-300 text-sm font-silk-light">
                          <li className="flex items-start gap-2">
                            <span>🧑‍🎓</span>
                            <span>
                              B.Tech CSE student at Lovely Professional University (CGPA: 8.26)
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span>🎯</span>
                            <span>
                              Focused on AI/ML, data science, and full-stack development
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span>🧪</span>
                            <span>
                              Exploring:{" "}
                              <strong className="text-blue-400 font-plain">
                                Machine Learning
                              </strong>
                              ,{" "}
                              <strong className="text-blue-400 font-plain">
                                NLP
                              </strong>
                              ,{" "}
                              <strong className="text-blue-400 font-plain">
                                Django & FastAPI
                              </strong>
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span>✉️</span>
                            <span>
                              Reach me:{" "}
                              <a
                                href="mailto:mayankpandey8534@gmail.com"
                                className="text-blue-400 hover:underline font-plain"
                              >
                                mayankpandey8534@gmail.com
                              </a>
                            </span>
                          </li>
                        </ul>
                      </div>

                      {/* Tech Stack */}
                      <div className="bg-[#161b22] rounded-lg p-4 border border-gray-700/30">
                        <h3 className="text-lg font-plain text-white mb-3">
                          🧰 Tech Stack
                        </h3>
                        <div className="grid grid-cols-6 md:grid-cols-8 gap-2">
                          {[
                            {
                              name: "Python",
                              color: "bg-green-500",
                              icon: "🐍",
                            },
                            { name: "C++", color: "bg-blue-500", icon: "⚙️" },
                            { name: "Java", color: "bg-orange-500", icon: "☕" },
                            { name: "SQL", color: "bg-yellow-500", icon: "🗄️" },
                            {
                              name: "Django",
                              color: "bg-teal-500",
                              icon: "🌿",
                            },
                            { name: "React", color: "bg-cyan-500", icon: "⚛️" },
                            {
                              name: "FastAPI",
                              color: "bg-emerald-500",
                              icon: "⚡",
                            },
                            { name: "Git", color: "bg-red-500", icon: "📦" },
                          ].map((tech, index) => (
                            <div
                              key={index}
                              className="flex flex-col items-center p-2 bg-[#21262d] rounded-lg hover:bg-[#30363d] transition-colors group"
                            >
                              <div
                                className={`w-6 h-6 rounded flex items-center justify-center text-sm mb-1 ${tech.color}`}
                              >
                                <span className="filter drop-shadow-sm">
                                  {tech.icon}
                                </span>
                              </div>
                              <span className="text-xs text-gray-400 group-hover:text-white transition-colors">
                                {tech.name}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* GitHub Stats Section */}
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-[#161b22] rounded-lg p-4 border border-gray-700/30">
                          <h3 className="text-lg font-plain text-white mb-3">
                            🔥 GitHub Stats
                          </h3>
                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-gray-300 text-sm">
                                Public Repos
                              </span>
                              <span className="text-green-400 font-bold">
                                10+
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-gray-300 text-sm">
                                Top Hackathon
                              </span>
                              <span className="text-blue-400 font-bold">Top 25/2000+</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-gray-300 text-sm">
                                CGPA
                              </span>

                              <span className="text-purple-400 font-bold">
                                8.26/10
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-gray-300 text-sm">
                                NLP Training
                              </span>
                              <span className="text-yellow-400 font-bold">
                                Jun–Aug '25
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="bg-[#161b22] rounded-lg p-4 border border-gray-700">
                          <h3 className="text-lg font-bold text-white mb-3">
                            🔝 Top Languages
                          </h3>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-gray-300 flex-1 text-sm">
                                Python
                              </span>
                              <span className="text-gray-400 text-xs">40%</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              <span className="text-gray-300 flex-1 text-sm">
                                C++
                              </span>
                              <span className="text-gray-400 text-xs">25%</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                              <span className="text-gray-300 flex-1 text-sm">
                                SQL
                              </span>
                              <span className="text-gray-400 text-xs">15%</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                              <span className="text-gray-300 flex-1 text-sm">
                                Java
                              </span>
                              <span className="text-gray-400 text-xs">12%</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                              <span className="text-gray-300 flex-1 text-sm">
                                HTML/CSS
                              </span>
                              <span className="text-gray-400 text-xs">8%</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Current Learning Goal */}
                      <div className="bg-[#161b22] rounded-lg p-4 border border-gray-700/30 text-center">
                        <h3 className="text-lg font-plain text-white mb-3">
                          🎯 Current Learning Goal
                        </h3>
                        <div className="bg-blue-600 text-white px-4 py-2 rounded-lg inline-block font-plain text-sm">
                          Learning Android App Development 📱
                        </div>
                      </div>

                      {/* Visitor Counter */}
                      <div className="text-center">
                        <div className="inline-block hover:scale-105 transition-transform">
                          <img 
                            src="https://api.visitorbadge.io/api/visitors?path=mynkpandey.portfolio&countColor=%2322c55e&label=Portfolio%20Views&labelColor=%231f2937" 
                            alt="Portfolio Views" 
                            className="h-7 rounded-lg"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ContainerScroll>
            </section>

            {/* About Section - Frame 2 */}
            <section
              id="about"
              className="py-16 md:py-20 lg:py-28 px-4 relative z-10"
            >
              <div className="max-w-6xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="mb-12 md:mb-16 lg:mb-20 text-center"
                >
                  <h2 className="text-3xl md:text-4xl font-plain-light mb-4">
                    About Me
                  </h2>
                  <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base font-silk-light">
                    A passionate developer crafting digital experiences with
                    modern technologies
                  </p>
                </motion.div>

                {/* About Me Content */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="mb-16 md:mb-20 lg:mb-24"
                >
                  <div className="bg-black/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-6 md:p-8 max-w-4xl mx-auto">
                    <div className="prose prose-invert max-w-none">
                      <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-6 font-silk-light">
                        I'm a passionate and driven{" "}
                        <strong className="text-white font-plain">
                          AI/ML Developer and Software Engineer
                        </strong>
                        , with expertise in machine learning, full-stack development, and data-driven problem solving.
                      </p>
                      <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-6 font-silk-light">
                        I thrive on building{" "}
                        <strong className="text-white font-plain">
                          intelligent systems
                        </strong>{" "}
                        and solving complex
                        <strong className="text-white font-plain">
                          {" "}
                          real-world challenges
                        </strong>
                        . My experience spans from creating{" "}
                        <strong className="text-white font-plain">
                          smart campus management systems
                        </strong>{" "}
                        to building{" "}
                        <strong className="text-white font-plain">
                          environmental monitoring platforms
                        </strong>{" "}
                        and participating in{" "}
                        <strong className="text-white font-plain">
                          national hackathons
                        </strong>
                        .
                      </p>
                      <p className="text-gray-300 text-base md:text-lg leading-relaxed font-silk-light">
                        My projects combine AI/ML with real-world impact—from groundwater contamination
                        detection to predictive maintenance, built with clean code and modern frameworks.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Education Section */}
                <div className="mb-12 md:mb-20 lg:mb-32">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl mx-auto"
                  >
                    <div className="space-y-6">
                      <h3 className="text-2xl md:text-3xl font-plain text-white mb-6 text-center">
                        Education
                      </h3>
                      <div className="bg-black/50 backdrop-blur-sm border border-gray-800/50 rounded-2xl p-6 md:p-8">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-12 h-12 bg-gray-900 border border-gray-800 rounded-xl flex items-center justify-center">
                            <span className="text-2xl">🎓</span>
                          </div>
                          <div className="flex-1">
                            <h4 className="text-lg md:text-xl font-plain text-white mb-2">
                              Bachelor of Technology
                            </h4>
                            <p className="text-gray-400 font-silk-light mb-1">
                              Computer Science and Engineering
                            </p>
                            <p className="text-gray-500 text-sm font-silk-light">
                              Lovely Professional University, Phagwara, Punjab
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                          <span className="text-gray-400 font-silk-light text-sm">
                            Aug 2023 – Present
                          </span>
                          <div className="bg-gray-900 border border-gray-900 rounded-lg px-3 py-1 flex items-center gap-2">
                            <span className="text-yellow-500 text-sm">⭐</span>
                            <span className="text-white font-plain text-sm">
                              CGPA: 8.26
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Ultra Modern Dark Skills Section */}
                <motion.div
                  id="skills"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="relative overflow-hidden mt-8 md:mt-12 lg:mt-16 pt-8 md:pt-12 lg:pt-16"
                >
                  {/* Header */}
                  <div className="text-center mb-8 md:mb-12 lg:mb-16">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      className="inline-block"
                    >
                      <h3 className="text-2xl md:text-3xl font-plain mb-2 md:mb-4 lg:mb-2 flex items-center justify-center gap-3">
                        <span className="text-white">⚡</span>
                        Technical Skills
                      </h3>
                    </motion.div>
                  </div>

                  {/* Skills Grid - Modern Dark Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-4 max-w-5xl mx-auto px-2 md:px-0">
                    {[
                      {
                        name: "Python",
                        icon: "🐍",
                        category: "Languages",
                        color: "green",
                      },
                      {
                        name: "C++",
                        icon: "⚙️",
                        category: "Languages",
                        color: "blue",
                      },
                      {
                        name: "Java",
                        icon: "☕",
                        category: "Languages",
                        color: "orange",
                      },
                      {
                        name: "SQL",
                        icon: "🗄️",
                        category: "Languages",
                        color: "yellow",
                      },
                      {
                        name: "HTML/CSS",
                        icon: "🌐",
                        category: "Frontend",
                        color: "orange",
                      },
                      {
                        name: "React",
                        icon: "⚛️",
                        category: "Frontend",
                        color: "cyan",
                      },

                      {
                        name: "Django",
                        icon: "🌿",
                        category: "Backend",
                        color: "teal",
                      },
                      {
                        name: "FastAPI",
                        icon: "⚡",
                        category: "Backend",
                        color: "emerald",
                      },
                      {
                        name: "NumPy",
                        icon: "🔢",
                        category: "ML/Data",
                        color: "blue",
                      },
                      {
                        name: "Pandas",
                        icon: "🐼",
                        category: "ML/Data",
                        color: "purple",
                      },

                      {
                        name: "Scikit-Learn",
                        icon: "🤖",
                        category: "ML/Data",
                        color: "violet",
                      },
                      {
                        name: "GitHub",
                        icon: "📦",
                        category: "Tools",
                        color: "red",
                      },
                    ].map((skill, index) => {
                      const colorClasses = {
                        cyan: "border-cyan-500/20 hover:border-cyan-400/40 hover:bg-cyan-500/5",
                        gray: "border-gray-500/20 hover:border-gray-400/40 hover:bg-gray-500/5",
                        blue: "border-blue-500/20 hover:border-blue-400/40 hover:bg-blue-500/5",
                        yellow:
                          "border-yellow-500/20 hover:border-yellow-400/40 hover:bg-yellow-500/5",
                        teal: "border-teal-500/20 hover:border-teal-400/40 hover:bg-teal-500/5",
                        orange:
                          "border-orange-500/20 hover:border-orange-400/40 hover:bg-orange-500/5",
                        green:
                          "border-green-500/20 hover:border-green-400/40 hover:bg-green-500/5",
                        emerald:
                          "border-emerald-500/20 hover:border-emerald-400/40 hover:bg-emerald-500/5",
                        pink: "border-pink-500/20 hover:border-pink-400/40 hover:bg-pink-500/5",
                        red: "border-red-500/20 hover:border-red-400/40 hover:bg-red-500/5",
                        purple:
                          "border-purple-500/20 hover:border-purple-400/40 hover:bg-purple-500/5",
                        violet:
                          "border-violet-500/20 hover:border-violet-400/40 hover:bg-violet-500/5",
                      }[skill.color];

                      return (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: index * 0.05 }}
                          whileHover={{ scale: 1.05, y: -2 }}
                          className="group cursor-pointer"
                        >
                          <div
                            className={`
                      relative bg-[#0a0a0a]/50 backdrop-blur-sm border rounded-xl p-3 md:p-4
                      transition-all duration-300 h-full flex flex-col items-center justify-center gap-2 md:gap-3
                      ${colorClasses}
                    `}
                          >
                            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                            <div className="relative z-10 text-center">
                              <div className="text-lg md:text-2xl mb-1 md:mb-2 transition-transform duration-300 group-hover:scale-110">
                                {skill.icon}
                              </div>
                              <h4 className="text-xs md:text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-300">
                                {skill.name}
                              </h4>
                              <span className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors duration-300 hidden sm:block">
                                {skill.category}
                              </span>
                            </div>

                            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Bottom Stats Bar */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="mt-12 md:mt-16 lg:mt-20 mb-12 md:mb-16 lg:mb-20 flex flex-wrap justify-center gap-4 md:gap-8 text-center px-4"
                  >
                    {[
                      { label: "Technologies", value: "12+" },
                      { label: "CGPA", value: "8.26" },
                      { label: "Projects Built", value: "4+" },
                      { label: "Hackathons", value: "Top 25" },
                    ].map((stat, index) => (
                      <div key={index} className="group min-w-[80px]">
                        <div className="text-xl md:text-2xl font-plain text-white group-hover:text-gray-300 transition-colors">
                          {stat.value}
                        </div>
                        <div className="text-xs md:text-sm text-gray-400 group-hover:text-gray-300 transition-colors font-silk-light">
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </motion.div>
              </div>
            </section>

            {/* Projects Section - Frame 3 */}
            <section
              id="projects"
              className="py-12 md:py-16 lg:py-20 px-4 relative z-10 mt-8 md:mt-12 lg:mt-16"
            >
              <div className="max-w-7xl mx-auto">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="mb-16 text-center"
                >
                  <h2 className="text-4xl md:text-5xl font-plain-light mb-6">
                    Featured Projects
                  </h2>
                  <p className="text-gray-400 text-lg max-w-2xl mx-auto font-silk-light">
                    Showcasing innovative solutions and modern web applications
                    built with cutting-edge technologies
                  </p>
                </motion.div>

                {/* Infinite Scrolling 3D Cards */}
                <InfiniteScroll speed={30} className="mb-8">
                  {projects.map((project, index) => (
                    <div key={index} className="inline-block mx-2 md:mx-4">
                      <CardContainer className="inter-var">
                        <CardBody className="bg-black/90 backdrop-blur-sm relative group/card hover:shadow-2xl hover:shadow-emerald-500/[0.1] border-white/[0.05] w-[280px] sm:w-[320px] md:w-[400px] h-auto rounded-xl p-4 md:p-6 border">
                          {/* Title */}
                          <CardItem
                            translateZ="50"
                            className="text-lg md:text-xl font-plain text-white"
                          >
                            {project.title}
                          </CardItem>

                          {/* Description - Fixed to show 3 lines */}
                          <CardItem
                            as="p"
                            translateZ="60"
                            className="text-gray-300 text-xs md:text-sm mt-2 w-full break-words line-clamp-3 leading-relaxed"
                          >
                            {project.description}
                          </CardItem>

                          {/* Project Image */}
                          <CardItem
                            translateZ="100"
                            className="w-full mt-3 md:mt-4"
                          >
                            <img
                              src={project.image}
                              height="1000"
                              width="1000"
                              className="h-40 md:h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                              alt={project.title}
                            />
                          </CardItem>

                          {/* Tech Stack Badges */}
                          <CardItem
                            translateZ="60"
                            className="flex flex-wrap gap-1 md:gap-2 mt-3 md:mt-4"
                          >
                            {project.tech.map((tech, techIndex) => (
                              <span
                                key={techIndex}
                                className="px-2 py-1 rounded-lg md:rounded-xl bg-gray-800 text-gray-200 text-xs font-plain border border-gray-700/50"
                              >
                                {tech}
                              </span>
                            ))}
                          </CardItem>

                          {/* Buttons */}
                          <div className="flex flex-col sm:flex-row gap-2 sm:justify-between sm:items-center mt-4 md:mt-6">
                            <CardItem
                              translateZ={20}
                              as="a"
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 md:px-4 py-2 rounded-lg md:rounded-xl text-xs font-plain text-white border border-gray-600/50 hover:bg-gray-800 transition-colors w-full sm:w-auto text-center cursor-pointer"
                            >
                              Live Demo →
                            </CardItem>
                            <CardItem
                              translateZ={20}
                              as="a"
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 md:px-4 py-2 rounded-lg md:rounded-xl bg-white text-black text-xs font-plain hover:bg-gray-200 transition-colors w-full sm:w-auto text-center cursor-pointer"
                            >
                              View Code
                            </CardItem>
                          </div>
                        </CardBody>
                      </CardContainer>
                    </div>
                  ))}
                </InfiniteScroll>

                {/* Reverse Direction Scrolling */}
                <InfiniteScroll speed={35} direction="right" className="mb-16">
                  {projects
                    .slice()
                    .reverse()
                    .map((project, index) => (
                      <div
                        key={`reverse-${index}`}
                        className="inline-block mx-2 md:mx-4"
                      >
                        <CardContainer className="inter-var">
                          <CardBody className="bg-black/90 backdrop-blur-sm relative group/card hover:shadow-2xl hover:shadow-blue-500/[0.1] border-white/[0.05] w-[280px] sm:w-[320px] md:w-[400px] h-auto rounded-xl p-4 md:p-6 border">
                            {/* Project Title */}
                            <CardItem
                              translateZ="50"
                              className="text-lg md:text-xl font-plain text-white"
                            >
                              {project.title}
                            </CardItem>

                            {/* Project Description */}
                            <CardItem
                              as="p"
                              translateZ="60"
                              className="text-gray-300 text-xs md:text-sm mt-2 w-full break-words line-clamp-3 leading-relaxed"
                            >
                              {project.description}
                            </CardItem>

                            {/* Image */}
                            <CardItem
                              translateZ="100"
                              className="w-full mt-3 md:mt-4"
                            >
                              <img
                                src={project.image}
                                height="1000"
                                width="1000"
                                className="h-40 md:h-60 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                                alt={project.title}
                              />
                            </CardItem>

                            {/* Tech Stack */}
                            <CardItem
                              translateZ="60"
                              className="flex flex-wrap gap-1 md:gap-2 mt-3 md:mt-4"
                            >
                              {project.tech.map((tech, techIndex) => (
                                <span
                                  key={techIndex}
                                  className="px-2 py-1 rounded-lg md:rounded-xl bg-gray-800 text-gray-200 text-xs font-plain border border-gray-700/50"
                                >
                                  {tech}
                                </span>
                              ))}
                            </CardItem>

                            {/* Buttons */}
                            <div className="flex flex-col sm:flex-row gap-2 sm:justify-between sm:items-center mt-4 md:mt-6">
                              <CardItem
                                translateZ={20}
                                as="a"
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 md:px-4 py-2 rounded-lg md:rounded-xl text-xs font-plain text-white border border-gray-600/50 hover:bg-gray-800 transition-colors w-full sm:w-auto text-center cursor-pointer"
                              >
                                Live Demo →
                              </CardItem>
                              <CardItem
                                translateZ={20}
                                as="a"
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 md:px-4 py-2 rounded-lg md:rounded-xl bg-white text-black text-xs font-plain hover:bg-gray-200 transition-colors w-full sm:w-auto text-center cursor-pointer"
                              >
                                View Code
                              </CardItem>
                            </div>
                          </CardBody>
                        </CardContainer>
                      </div>
                    ))}
                </InfiniteScroll>

                {/* Call to Action */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-center"
                >
                  <p className="text-gray-400 mb-6">
                    Want to see more projects or collaborate on something
                    amazing?
                  </p>
                  <motion.button
                    onClick={() => {
                      setCurrentView("projects");
                      // Scroll to top when navigating to projects page
                      setTimeout(() => {
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }, 100);
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 cursor-pointer"
                  >
                    View All Projects
                  </motion.button>
                </motion.div>
              </div>
            </section>

            {/* Footer */}
            <footer className="relative bg-black border-t border-gray-800 mt-12 md:mt-16 lg:mt-20">
              <div className="relative z-10 py-12 md:py-20 px-4">
                <div className="max-w-6xl mx-auto">
                  {/* Main Footer Content */}
                  <div className="text-center">
                    {/* Have a project text */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6 }}
                      className="mb-6 md:mb-8"
                    >
                      <p className="text-gray-400 text-xs md:text-sm uppercase tracking-wider mb-4 md:mb-8 font-plain-light">
                        HAVE A PROJECT IN MIND?
                      </p>
                    </motion.div>

                    {/* Large LET'S TALK text */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="mb-6 md:mb-8"
                    >
                      <h2 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-plain-light text-gray-200 opacity-20 leading-none">
                        LET'S TALK
                      </h2>
                    </motion.div>

                    {/* Contact Me Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.3 }}
                      className="mb-12 md:mb-16"
                    >
                      <motion.button
                        onClick={() => setCurrentView("contact")}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-plain text-sm md:text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform"
                      >
                        Contact Me
                      </motion.button>
                    </motion.div>

                    {/* Social Media Icons and Back to Top */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="flex flex-col md:flex-row justify-between items-center mb-8 md:mb-12 space-y-6 md:space-y-0"
                    >
                      {/* Social Media Icons */}
                      <div className="flex flex-wrap justify-center md:justify-start gap-2 md:gap-4">
                        {[
                          {
                            name: "GITHUB",
                            url: "https://github.com/mynkpandey",
                          },
                          {
                            name: "LINKEDIN",
                            url: "https://linkedin.com/in/mayank-pandey-112",
                          },
                          {
                            name: "EMAIL",
                            url: "mailto:mayankpandey8534@gmail.com",
                          },
                        ].map((social, index) => (
                          <motion.a
                            key={social.name}
                            href={social.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-3 md:px-6 py-2 md:py-3 border border-gray-700 rounded-full text-gray-300 hover:border-gray-500 hover:text-white transition-all duration-300 text-xs md:text-sm font-plain"
                          >
                            {social.name}
                          </motion.a>
                        ))}
                      </div>

                      {/* Back to Top */}
                      <motion.button
                        onClick={() =>
                          window.scrollTo({ top: 0, behavior: "smooth" })
                        }
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                      >
                        <span className="text-xs md:text-sm font-plain-light">
                          BACK TO TOP
                        </span>
                        <div className="w-6 h-6 md:w-8 md:h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors">
                          <svg
                            className="w-3 h-3 md:w-4 md:h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 15l7-7 7 7"
                            />
                          </svg>
                        </div>
                      </motion.button>
                    </motion.div>

                    {/* Bottom Section */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.6 }}
                      className="border-t border-gray-800 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center text-xs md:text-sm text-gray-500 space-y-4 md:space-y-0 font-silk-light"
                    >
                      <p>© 2026</p>
                      <div className="flex flex-col md:flex-row gap-2 md:gap-8 text-center">
                        <p>
                          Design by{" "}
                          <span className="text-gray-400">Mayank Pandey</span>
                        </p>
                        <p>
                          Development by{" "}
                          <span className="text-gray-400">Mayank Pandey</span>
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </footer>

            {/* Floating Dock */}
            <div className="fixed bottom-4 md:bottom-4 left-1/2 transform -translate-x-1/2 z-50 pb-safe">
              <FloatingDock
                items={displayNavItems}
                desktopClassName="bg-black/80 backdrop-blur-md border border-gray-800"
                mobileClassName="bg-black/80 backdrop-blur-md border border-gray-800"
              />
            </div>
          </div>
        </div>
      )}

      {currentView === "projects" && (
        <AllProjectsPage
          onBackToHome={() => setCurrentView("home")}
          onNavigateToContact={() => setCurrentView("contact")}
        />
      )}

      {currentView === "contact" && (
        <ContactPage onBackToHome={() => setCurrentView("home")} />
      )}
    </>
  );
};

export default SimplePortfolio;
