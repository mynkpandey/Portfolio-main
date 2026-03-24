import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { SimpleParticles } from "./ui/simple-particles";
import { FloatingDock } from "./ui/floating-dock";
import {
  IconHome,
  IconMail,
  IconArrowLeft,
  IconMapPin,
  IconPhone,
  IconSend,
  IconCheck,
  IconX,
} from "@tabler/icons-react";

const ContactPage = ({ onBackToHome }: { onBackToHome: () => void }) => {
  const [locationText, setLocationText] = useState("Phagwara, Punjab, India");
  const [mapUrl, setMapUrl] = useState("https://maps.google.com/maps?q=Phagwara,+Punjab,+India&t=&z=12&ie=UTF8&iwloc=&output=embed");

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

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

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      // Use Vercel API endpoint
      const apiUrl = "/api/contact";

      console.log("Submitting form to:", apiUrl);
      console.log("Form data:", formData);

      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      console.log("Response status:", response.status);
      console.log(
        "Response headers:",
        Object.fromEntries(response.headers.entries()),
      );

      if (response.ok) {
        const responseData = await response.json();
        console.log("Success response:", responseData);
        setSubmitStatus("success");
        setFormData({ fullName: "", email: "", message: "" });
      } else {
        const errorData = await response.json();
        console.error("Error response:", errorData);
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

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
                Contact Me
              </h1>
              <p className="text-gray-400 text-lg max-w-3xl mx-auto mb-8 font-silk-light">
                Let's discuss your next project or just say hello. I'm always
                excited to connect with fellow developers and potential
                collaborators.
              </p>

              {/* Social Media Links */}
              <div className="flex justify-center space-x-6">
                <a
                  href="https://github.com/mynkpandey"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 bg-gray-800/50 hover:bg-gray-700/70 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <svg
                    className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>

                <a
                  href="https://www.linkedin.com/in/mayank-pandey-112"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 bg-gray-800/50 hover:bg-blue-600/70 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <svg
                    className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>

                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-3 bg-gray-800/50 hover:bg-blue-400/70 rounded-full transition-all duration-300 hover:scale-110"
                >
                  <IconSend className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-20 px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-8"
              >
                <div>
                  <h2 className="text-3xl font-plain mb-6 text-white">
                    Get In Touch
                  </h2>
                  <p className="text-gray-400 mb-8 text-lg leading-relaxed font-silk-light">
                    I'm always interested in new opportunities, whether it's a
                    full-time position, freelance project, or collaboration.
                    Feel free to reach out if you'd like to discuss anything!
                  </p>
                </div>

                {/* Contact Details */}
                <div className="space-y-6">
                  <motion.div
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 p-4 rounded-lg bg-gray-900/50 border border-gray-800 hover:border-gray-700 transition-all"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                      <IconMail className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-white text-left">
                        Email
                      </h3>
                      <p className="text-gray-400 text-left">
                        mayankpandey8534@gmail.com
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 p-4 rounded-lg bg-gray-900/50 border border-gray-800 hover:border-gray-700 transition-all"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-blue-600 flex items-center justify-center">
                      <IconMapPin className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-white text-left">
                        Location
                      </h3>
                      <p className="text-gray-400 text-left">
                        {locationText}
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 p-4 rounded-lg bg-gray-900/50 border border-gray-800 hover:border-gray-700 transition-all"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center">
                      <IconPhone className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-white text-left">
                        Phone
                      </h3>
                      <p className="text-gray-400 text-left">
                        +91 8534814346
                      </p>
                    </div>
                  </motion.div>
                </div>

                {/* Map */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="h-64 rounded-lg overflow-hidden border border-gray-800"
                >
                  <iframe
                    src={mapUrl}
                    title="Location Map"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "grayscale(1) invert(1)" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </motion.div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-2xl p-8"
              >
                <h2 className="text-3xl font-bold mb-6 text-white">
                  Send Message
                </h2>

                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 rounded-lg bg-green-500/20 border border-green-500/30 flex items-center gap-3"
                  >
                    <IconCheck className="w-5 h-5 text-green-400" />
                    <p className="text-green-400">
                      Message sent successfully! I'll get back to you soon.
                    </p>
                  </motion.div>
                )}

                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 rounded-lg bg-red-500/20 border border-red-500/30 flex items-center gap-3"
                  >
                    <IconX className="w-5 h-5 text-red-400" />
                    <p className="text-red-400">
                      Failed to send message. Please try again or email me
                      directly.
                    </p>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      Your Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                      placeholder="Tell me about your project, idea, or just say hello..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <IconSend className="w-5 h-5" />
                    )}
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </motion.button>
                </form>
              </motion.div>
            </div>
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
                  <motion.a
                    href="mailto:mayankpandey8534@gmail.com"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-plain text-sm md:text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform"
                  >
                    Email Me
                  </motion.a>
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

export default ContactPage;
