import React from "react";

const Resume: React.FC = () => {
  return (
    <section className="font-sans">
      {/* Top Section - Dark Blue Background */}
      <div className="relative bg-[#1e145c] text-white flex flex-col lg:flex-row px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pb-16 sm:pb-20 gap-6 lg:gap-8">
        {/* Left Side - Education */}
        <div className="w-full lg:w-1/2 relative pt-8 sm:pt-10 min-w-0 mb-4 lg:mb-8">
          <h2 className="text-yellow-400 text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6">
            Education
          </h2>
          <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
            <div className="flex items-start gap-3 group">
              <span className="text-yellow-400 text-base sm:text-lg group-hover:scale-125 transition-transform flex-shrink-0 mt-1">
                ◆
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-yellow-400 text-sm sm:text-base">
                  2021-2025
                </p>
                <p className="text-base sm:text-lg mt-1 leading-snug">
                  Bachelor's Degree in Business Information Technology
                </p>
                <p className="text-xs sm:text-sm text-gray-300 mt-1">
                  Africa Nazarene University | GPA 3.099/4.0
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 group">
              <span className="text-yellow-400 text-base sm:text-lg group-hover:scale-125 transition-transform flex-shrink-0 mt-1">
                ◆
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-yellow-400 text-sm sm:text-base">
                  2023
                </p>
                <p className="text-base sm:text-lg mt-1 leading-snug">
                  Certificate in Technical Support
                </p>
                <p className="text-xs sm:text-sm text-gray-300 mt-1">
                  IBM through Coursera Learning Platform
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 group">
              <span className="text-yellow-400 text-base sm:text-lg group-hover:scale-125 transition-transform flex-shrink-0 mt-1">
                ◆
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-yellow-400 text-sm sm:text-base">
                  2021
                </p>
                <p className="text-base sm:text-lg mt-1 leading-snug">
                  Certificate in Information and Digital Literacy
                </p>
                <p className="text-xs sm:text-sm text-gray-300 mt-1">
                  The University of Sydney
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Technical Skills */}
        <div className="w-full lg:w-1/2 relative min-w-0">
          {/* RESUME heading - responsive background text */}
          <div className="text-lg sm:text-2xl md:text-4xl lg:text-5xl xl:text-6xl text-white/10 font-serif italic transform -rotate-2 leading-none mb-2 sm:mb-4 select-none">
            <p className="leading-none hover:text-white/20 transition-colors">
              RESUME
            </p>
            <p className="leading-none hover:text-white/20 transition-colors mt-1 sm:mt-2">
              RESUME
            </p>
          </div>

          <h2
            id="skills"
            className="text-yellow-400 text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 scroll-mt-20"
          >
            Technical Skills
          </h2>

          <div className="mb-4 sm:mb-6">
            <p className="text-white font-semibold mb-2 sm:mb-3 text-sm sm:text-base">
              Frontend Technologies
            </p>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {[
                "React",
                "TypeScript",
                "JavaScript",
                "HTML5",
                "CSS3",
                "TailwindCSS",
              ].map((tech) => (
                <span
                  key={tech}
                  className="bg-white text-black px-2 sm:px-3 py-1 rounded text-xs sm:text-sm font-medium hover:shadow-md transition-shadow"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-4 sm:mb-6">
            <p className="text-white font-semibold mb-2 sm:mb-3 text-sm sm:text-base">
              Tools & Software
            </p>
            <div className="flex flex-wrap gap-1.5 sm:gap-2">
              {["Git", "GitHub", "Firebase", "Figma", "VS Code"].map((tool) => (
                <span
                  key={tool}
                  className="bg-white text-black px-2 sm:px-3 py-1 rounded text-xs sm:text-sm font-medium hover:shadow-md transition-shadow"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {[
              "UI Development",
              "Web Design",
              "Technical Support",
              "Content Creation",
            ].map((skill) => (
              <button
                key={skill}
                className="bg-black text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium hover:bg-gray-800 transition-colors"
              >
                {skill}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section - Cream Background */}
      <div className="relative bg-[#fef9e6] text-black px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-40 sm:pt-44 md:pt-48 lg:pt-32 xl:pt-28 pb-8 sm:pb-10 flex flex-col md:flex-row gap-6 lg:gap-8">
        {/* Profile Summary Card - Mobile-First Responsive */}
        <div className="absolute top-0 left-4 right-4 sm:left-6 sm:right-6 md:left-8 md:right-8 lg:left-12 lg:right-auto lg:w-80 xl:w-96 transform -translate-y-1/2 z-30 bg-lime-300 text-black p-3 sm:p-4 md:p-5 rounded-xl shadow-xl hover:scale-[1.01] sm:hover:scale-[1.02] transition-transform duration-300 max-w-none lg:max-w-md min-h-[180px] sm:min-h-[200px]">
          <h3 className="font-serif text-sm sm:text-base md:text-lg font-bold mb-2 sm:mb-3 text-center bg-clip-text text-transparent bg-gradient-to-r from-emerald-800 to-teal-600">
            Profile Summary
          </h3>

          <div className="flex flex-col gap-2 sm:gap-3">
            {/* Timeline - Simplified for mobile */}
            <div className="flex justify-center sm:justify-start">
              <div className="flex flex-row gap-3 sm:gap-4">
                {[
                  { label: "Frontend", icon: "◆" },
                  { label: "Creative", icon: "◆" },
                  { label: "Tech", icon: "◆" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center group cursor-pointer"
                  >
                    <span className="text-emerald-700 text-xs sm:text-sm transform group-hover:scale-110 transition-transform">
                      {item.icon}
                    </span>
                    <span className="text-xs font-medium mt-0.5">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Profile Summary Text - Condensed */}
            <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
              <p className="leading-tight sm:leading-relaxed hover:text-emerald-800 transition-colors">
                Recent graduate specializing in frontend development with
                responsive user experiences.
              </p>
              <p className="leading-tight sm:leading-relaxed hover:text-emerald-800 transition-colors">
                Strong foundation in React, TypeScript, and modern web
                technologies.
              </p>
            </div>
          </div>

          {/* Achievement badges - Smaller on mobile */}
          <div className="flex gap-1.5 sm:gap-2 mt-2 sm:mt-3 justify-center flex-wrap">
            <button className="bg-emerald-800 text-white px-2 py-0.5 sm:py-1 rounded-full text-xs font-medium hover:bg-emerald-700 transition-colors shadow-sm">
              3.099 GPA
            </button>
            <button className="bg-emerald-800 text-white px-2 py-0.5 sm:py-1 rounded-full text-xs font-medium hover:bg-emerald-700 transition-colors shadow-sm">
              BIT Graduate
            </button>
          </div>
        </div>

        {/* Soft Skills */}
        <div className="w-full md:w-1/2 min-w-0">
          <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3">
            Soft Skills
          </h3>
          <p className="text-sm sm:text-base leading-relaxed">
            Communication, Teamwork, Time Management, Online Engagement,
            Photography, Video Editing, Social Media Management,
            Problem-solving, Creative Thinking
          </p>
        </div>

        {/* Contact and Interests */}
        <div className="w-full md:w-1/2 min-w-0">
          {/* Contact Section */}
          <div className="mb-6 sm:mb-8">
            <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3">
              Contact
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <p className="font-bold text-sm sm:text-base">Phone</p>
                <p className="text-xs sm:text-sm text-gray-700">0748 461 234</p>
              </div>
              <div>
                <p className="font-bold text-sm sm:text-base">Email</p>
                <p className="text-xs sm:text-sm text-gray-700 break-all sm:break-normal">
                  achiengshila07@gmail.com
                </p>
              </div>
              <div className="sm:col-span-2 lg:col-span-1 xl:col-span-2">
                <p className="font-bold text-sm sm:text-base">Location</p>
                <p className="text-xs sm:text-sm text-gray-700">
                  Nairobi, Kenya
                </p>
              </div>
            </div>
          </div>

          {/* Interests Section */}
          <div>
            <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3">
              Interest
            </h3>
            <ul className="list-disc list-inside space-y-1 sm:space-y-2 text-sm sm:text-base">
              <li className="leading-relaxed">
                UI/UX experimentation through frontend projects
              </li>
              <li className="leading-relaxed">
                Creative content editing and visual storytelling
              </li>
              <li className="leading-relaxed">
                <span className="font-bold">
                  Photography and aesthetic composition
                </span>
              </li>
              <li className="leading-relaxed">
                <span className="font-bold">
                  Video editing and exploring digital tools
                </span>
              </li>
              <li className="leading-relaxed">
                Keeping up with tech and design trends
              </li>
              <li className="leading-relaxed">
                Collaborative and creative problem-solving
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
