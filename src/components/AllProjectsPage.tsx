import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PinContainer } from "./ui/3d-pin";
import { SimpleParticles } from "./ui/simple-particles";
import { FloatingDock } from "./ui/floating-dock";
import { IconHome, IconArrowLeft } from "@tabler/icons-react";

const AllProjectsPage = ({
  onBackToHome,
  onNavigateToContact,
}: {
  onBackToHome: () => void;
  onNavigateToContact?: () => void;
}) => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch projects from GitHub & Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    const fetchProjects = async () => {
      try {
        const response = await fetch('https://api.github.com/users/mynkpandey/repos?sort=updated');
        const data = await response.json();
        
        if (Array.isArray(data)) {
          const formattedProjects = data
            .filter((repo: any) => !repo.fork) // Exclude forks
            .map((repo: any) => {
              const nameLower = repo.name.toLowerCase();
              let imageUrl = `https://picsum.photos/seed/${repo.name}/600/400`;
              
              if (nameLower.includes('ecommerce')) imageUrl = '/ecommerce_site.jpg';
              else if (nameLower.includes('erp')) imageUrl = '/erp_college.jpg';
              else if (nameLower.includes('page') || nameLower.includes('replacement')) imageUrl = '/page_replacement_simulator.jpg';
              else if (nameLower.includes('preventive')) imageUrl = '/preventive_maintenance.jpg';
              else if (nameLower.includes('learnova') || nameLower.includes('lernova')) imageUrl = '/Learnova.jpg';
              else if (nameLower.includes('portfolio-main')) imageUrl = '/portfolio-main.png';
              else if (nameLower.includes('mynkpandey')) imageUrl = '/mynkpandey.png';
              else if (nameLower.includes('ascii')) imageUrl = '/ascii_art.jpg';
              else if (nameLower.includes('leetcode')) imageUrl = '/leetcode_solver.jpg';
              else if (nameLower.includes('preprocessor')) imageUrl = '/preprocessor_cli.jpg';

              return {
                title: repo.name.replace(/-/g, ' ').replace(/_/g, ' '),
                description: repo.description || 'No description available for this repository.',
                tech: repo.topics && repo.topics.length > 0 
                  ? repo.topics 
                  : (repo.language ? [repo.language] : ['GitHub Repo']),
                image: imageUrl,
                liveUrl: repo.homepage || repo.html_url,
                githubUrl: repo.html_url,
              };
            });
          setProjects(formattedProjects);
        }
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const navItems = [
    {
      title: "Home",
      icon: (
        <IconHome className="h-full w-full text-neutral-500 dark:text-neutral-300" />
      ),
      href: "#home",
      onClick: onBackToHome,
    },
  ];

  const ProjectCard = ({ project }: { project: any }) => (
    <PinContainer title={project.title} href={project.liveUrl}>
      <div className="flex basis-full flex-col p-4 tracking-tight text-slate-100/50 sm:basis-1/2 w-[20rem] h-[20rem]">
        <h3 className="max-w-xs !pb-2 !m-0 font-plain text-base text-slate-100">
          {project.title}
        </h3>
        <div className="text-base !m-0 !p-0 font-normal">
          <span className="text-slate-500 text-sm line-clamp-3 font-silk-light">
            {project.description}
          </span>
        </div>
        <div className="flex-1 w-full rounded-lg mt-4 bg-gradient-to-br from-violet-500 via-purple-500 to-blue-500 overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-wrap gap-1 mt-4">
          {project.tech.slice(0, 3).map((tech: string, index: number) => (
            <span
              key={index}
              className="px-2 py-1 rounded bg-gray-800 text-gray-200 text-xs"
            >
              {tech}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span className="px-2 py-1 rounded bg-gray-700 text-gray-300 text-xs">
              +{project.tech.length - 3}
            </span>
          )}
        </div>
      </div>
    </PinContainer>
  );

  const SectionHeader = ({
    title,
    description,
  }: {
    title: string;
    description: string;
  }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      <h2 className="text-3xl md:text-4xl font-plain mb-4 text-white">
        {title}
      </h2>
      <p className="text-gray-400 max-w-2xl mx-auto font-silk-light">
        {description}
      </p>
    </motion.div>
  );

  return (
    <div className="min-h-screen relative bg-black">
      <SimpleParticles />
      <div className="min-h-screen text-white relative z-10 w-full">
        {/* Header */}
        <section className="py-20 px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <div className="flex items-center justify-center gap-4 mb-6">
                <button
                  onClick={onBackToHome}
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors cursor-pointer font-silk-light"
                >
                  <IconArrowLeft className="w-5 h-5" />
                  Back to Home
                </button>
              </div>
              <h1 className="text-5xl md:text-7xl font-plain-light mb-6">
                All Projects
              </h1>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto font-silk-light">
                Explore my complete portfolio of web development, AI/ML, and
                clone projects. Each project represents a journey of learning,
                innovation, and technical excellence.
              </p>
            </motion.div>
          </div>
        </section>

        {/* All Projects Section from GitHub */}
        <section className="py-20 px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            <SectionHeader
              title="🚀 My GitHub Projects"
              description="Live repositories automatically fetched from my GitHub profile"
            />
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
              </div>
            ) : projects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 place-items-center">
                {projects.map((project, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: (index % 6) * 0.1 }}
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center text-gray-400 py-10 font-silk-light">
                No projects found or unable to fetch from GitHub API.
              </div>
            )}
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Let's Build Something Amazing Together
              </h2>
              <p className="text-gray-400 mb-8 text-lg">
                Interested in collaborating or have a project in mind? I'd love
                to hear from you!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.a
                  href="mailto:mayankpandey8534@gmail.com"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
                >
                  Get In Touch
                </motion.a>
                <motion.a
                  href="https://github.com/mynkpandey"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border border-gray-600 text-white px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-800 transition-all duration-300"
                >
                  View GitHub
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer */}
        <footer className="relative bg-black border-t border-gray-800 mt-20">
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
                    onClick={
                      onNavigateToContact ||
                      (() =>
                        (window.location.href =
                          "mailto:mayankpandey8534@gmail.com"))
                    }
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
                        url: "https://www.linkedin.com/in/mayank-pandey-112",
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
            items={navItems}
            desktopClassName="bg-black/80 backdrop-blur-md border border-gray-800"
            mobileClassName="bg-black/80 backdrop-blur-md border border-gray-800"
          />
        </div>
      </div>
    </div>
  );
};

export default AllProjectsPage;
