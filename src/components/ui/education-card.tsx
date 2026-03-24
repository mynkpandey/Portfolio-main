import React from "react";
import { motion } from "framer-motion";

interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  year: string;
  gpa: string;
}

interface EducationCardProps {
  education: EducationItem;
  index: number;
}

export const EducationCard: React.FC<EducationCardProps> = ({
  education,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group relative"
    >
      {/* Subtle glow effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-gray-600/20 to-gray-400/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500" />

      {/* Main black card */}
      <div className="relative bg-black border border-gray-800/50 rounded-3xl p-8 h-full transition-all duration-300 group-hover:border-gray-700/50">
        {/* Top section with icon and main info */}
        <div className="flex items-start gap-6 mb-6">
          {/* Icon */}
          <div className="w-16 h-16 bg-gray-900 border border-gray-800 rounded-2xl flex items-center justify-center group-hover:bg-gray-800 transition-colors">
            <span className="text-3xl">🎓</span>
          </div>

          {/* Main content */}
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-gray-200 transition-colors">
              {education.degree}
            </h3>
            <p className="text-gray-400 font-medium text-lg mb-1">{education.field}</p>
            <p className="text-gray-500">{education.institution}</p>
          </div>
        </div>

        {/* Bottom section with year and GPA */}
        <div className="flex items-center justify-between">
          <div className="text-gray-400 font-medium">
            {education.year}
          </div>

          {/* GPA Badge */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-2 flex items-center gap-2 group-hover:bg-gray-800 transition-colors">
            <span className="text-yellow-500 text-sm">⭐</span>
            <span className="text-white font-semibold text-sm">{education.gpa}</span>
          </div>
        </div>

        {/* Subtle inner glow on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Corner accent */}
        <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-gray-800/20 to-transparent rounded-tr-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </motion.div>
  );
};// Simple Education Section Component
interface EducationSectionProps {
  educationData: EducationItem[];
}

export const EducationSection: React.FC<EducationSectionProps> = ({
  educationData,
}) => {
  return (
    <section className="mb-20">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h3 className="text-5xl font-bold text-white mb-4">
          Education
        </h3>
        <p className="text-gray-400 max-w-lg mx-auto">
          Academic foundation that shapes my technical expertise
        </p>
      </motion.div>

      {/* Education Cards */}
      <div className="grid gap-6 max-w-3xl mx-auto">
        {educationData.map((edu, index) => (
          <EducationCard key={index} education={edu} index={index} />
        ))}
      </div>
    </section>
  );
};
