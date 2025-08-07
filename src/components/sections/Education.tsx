import React from "react";

const Education: React.FC = () => {
  return (
    <section
      id="about"
      className="py-20 bg-green-primary relative overflow-hidden"
    >
      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 text-vibrant-yellow text-3xl">
          ✦
        </div>
        <div className="absolute bottom-40 left-10 text-vibrant-yellow text-2xl">
          ✦
        </div>
        <div className="absolute top-1/2 right-1/4 text-vibrant-yellow text-lg">
          ✦
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
        {/* Left: Image */}
        <div className="md:w-1/2 w-full relative">
          <div className="relative w-[300px] h-[400px] md:w-[400px] md:h-[500px] mx-auto">
            <img
              src="src/assets/images/profile pic.png"
              alt="Profile"
              className="rounded-xl object-cover w-full h-full shadow-xl transform scale-105 -translate-x-6"
            />
          </div>
        </div>

        {/* Right: Personal Details */}
        <div className="md:w-1/2 w-full text-white">
          <p className="text-green-100 text-lg mb-2 font-semibold font-overlock">
            Beyond The Code
          </p>
          <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight font-overlock">
            Creative Problem Solver <br /> & Digital Storyteller
          </h2>
          <p className="text-gray-200 mb-6 leading-relaxed">
            When I'm not coding, I'm exploring the intersection of technology
            and creativity. I'm passionate about UI/UX experimentation, creating
            engaging digital content, and staying up-to-date with the latest
            tech trends. My background in digital content creation and technical
            support gives me a unique perspective on user experience.
          </p>

          {/* Interests & Activities */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-green-800 bg-opacity-30 p-4 rounded-lg">
              <h3 className="text-vibrant-yellow font-semibold mb-2 font-overlock">
                Creative Pursuits
              </h3>
              <ul className="text-gray-200 text-sm space-y-2">
                <li>• Photography & Visual Storytelling</li>
                <li>• Digital Content Editing</li>
                <li>• UI/UX Experimentation</li>
              </ul>
            </div>
            <div className="bg-green-800 bg-opacity-30 p-4 rounded-lg">
              <h3 className="text-vibrant-yellow font-semibold mb-2 font-overlock">
                Professional Growth
              </h3>
              <ul className="text-gray-200 text-sm space-y-2">
                <li>• Tech Trend Research</li>
                <li>• Collaborative Problem-Solving</li>
                <li>• Continuous Learning</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
