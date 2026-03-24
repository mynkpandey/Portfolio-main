import React from "react";

interface GitHubGlobeProps {
  className?: string;
}

export function GitHubGlobe({ className }: GitHubGlobeProps) {
  return (
    <div
      className={`w-full h-full ${className} flex items-center justify-center bg-black p-4 sm:p-6 md:p-8`}
    >
      <div className="max-w-4xl w-full px-2 sm:px-4">
        <div className="mb-6 sm:mb-8">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 sm:mb-4">
            Who I Am
          </h2>
          <div className="h-1 w-24 sm:w-32 bg-gradient-to-r from-white to-transparent"></div>
        </div>

        <div className="space-y-4 sm:space-y-6 text-gray-300 text-base sm:text-lg leading-relaxed">
          <p>
            I'm a passionate and driven{" "}
            <span className="text-white font-semibold">
              Full Stack Developer and DSA Solver
            </span>
            , with expertise in{" "}
            <span className="text-white">modern web technologies</span>,{" "}
            <span className="text-white">data structures & algorithms</span>,
            and <span className="text-white">problem solving</span>.
          </p>

          <p>
            I thrive on building{" "}
            <span className="text-white font-semibold">
              end-to-end applications
            </span>{" "}
            and solving complex{" "}
            <span className="text-white font-semibold">
              algorithmic challenges
            </span>
            . My experience spans from creating{" "}
            <span className="text-white font-semibold">
              scalable web solutions
            </span>{" "}
            to optimizing{" "}
            <span className="text-white font-semibold">data structures</span>{" "}
            and participating in{" "}
            <span className="text-white font-semibold">
              competitive programming
            </span>
            .
          </p>

          <p>
            My projects combine{" "}
            <span className="text-white">
              technical excellence with real-world impact
            </span>
            —ranging from{" "}
            <span className="text-white font-semibold">
              full-stack web applications
            </span>{" "}
            to{" "}
            <span className="text-white font-semibold">
              AI-powered solutions
            </span>{" "}
            built with efficient algorithms and clean code.
          </p>
        </div>
      </div>
    </div>
  );
}
