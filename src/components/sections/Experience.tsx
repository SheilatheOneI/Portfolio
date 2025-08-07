import React from "react";

const Experience: React.FC = () => {
  const experienceData = [
    {
      year: "2023",
      title: "Technical Support Certification",
      company: "IBM through Coursera",
      description:
        "Completed comprehensive training in IT support fundamentals, system administration, and troubleshooting. Gained practical knowledge in technical support and IT service management.",
    },
    {
      year: "2024-Present",
      title: "Digital Content Creator",
      company: "Personal Portfolio",
      description:
        "Created and managed digital content including photography, video editing, and visual storytelling. Developed strong skills in Adobe Suite, content planning, and social media management.",
    },
    {
      year: "2021",
      title: "Digital Literacy Specialist",
      company: "The University of Sydney Certificate",
      description:
        "Mastered information and digital literacy skills. Developed expertise in digital tools, online research methodologies, and digital communication strategies.",
    },
  ];

  return (
    <section className="py-20 bg-orange-primary relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
            Experience
          </h2>
        </div>

        {/* Experience Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experienceData.map((exp, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Year Badge */}
              <div className="bg-orange-primary text-white px-4 py-2 rounded-lg font-bold text-lg mb-6 inline-block">
                {exp.year}
              </div>

              {/* Job Title */}
              <h3 className="text-dark-primary text-xl font-bold mb-2">
                {exp.title}
              </h3>

              {/* Company */}
              <p className="text-orange-primary font-semibold text-lg mb-4">
                {exp.company}
              </p>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed">{exp.description}</p>

              {/* Decorative Elements */}
              <div className="mt-6 flex justify-between items-center">
                <div className="text-orange-primary text-2xl">✦</div>
                <div className="text-orange-secondary text-lg">✦</div>
              </div>
            </div>
          ))}
        </div>

        {/* Skills Tags */}
        <div className="mt-16 text-center">
          <div className="flex flex-wrap justify-center gap-4">
            <span className="bg-white text-orange-primary px-6 py-3 rounded-full font-bold">
              #ReactJS
            </span>
            <span className="bg-dark-primary text-white px-6 py-3 rounded-full font-bold">
              #TypeScript
            </span>
            <span className="bg-white text-orange-primary px-6 py-3 rounded-full font-bold">
              #Firebase
            </span>
            <span className="bg-dark-primary text-white px-6 py-3 rounded-full font-bold">
              #Frontend
            </span>
            <span className="bg-white text-orange-primary px-6 py-3 rounded-full font-bold">
              #WebDev
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
