import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  useScrollAnimation,
  slideUpVariant,
} from "../../hooks/useScrollAnimation";

type Project = {
  title: string;
  description: string;
  technologies: string[];
  image: string;
  demoLink: string;
  codeLink: string;
  category: string;
};

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [ref, controls] = useScrollAnimation();
  const projects: Project[] = [
    {
      title: "Gigit - Freelancer Platform",
      description:
        "Contributed to developing Gigit, a freelancer job search platform during my internship at The Band. Worked in a team environment implementing responsive features and participating in the full development lifecycle including sprint planning and code reviews.",
      technologies: [
        "React",
        "TypeScript",
        "Git",
        "Agile",
        "Team Collaboration",
      ],
      image: "src/assets/images/gigit.jpg",
      demoLink: "https://gigit-fe511.web.app/",
      codeLink: "https://github.com/SheilatheOneI/Developers.git",
      category: "frontend",
    },
    {
      title: "QR Attendance System",
      description:
        "Final year project: A comprehensive web application that enables real-time attendance tracking using QR codes. Features include user authentication, QR code generation, and real-time attendance monitoring with cloud backend integration.",
      technologies: [
        "React",
        "TypeScript",
        "TailwindCSS",
        "Firebase",
        "QR API",
      ],
      image: "src/assets/images/attendance.jpg",
      demoLink: "https://qr-attendance-b4232.web.app/",
      codeLink: "https://github.com/SheilatheOneI/QR-Attendance.git",
      category: "frontend",
    },
    {
      title: "AI-Enhanced Blog App",
      description:
        "A modern blog application enhanced with AI capabilities for content suggestions and user interaction. Built as part of a UI/UX school project, focusing on user experience and intelligent content management.",
      technologies: ["React", "JavaScript", "AI APIs", "UI/UX Design"],
      image: "src/assets/images/blog.png",
      demoLink: "https://github.com/SheilatheOneI/Blog-app-with-ai-incorporation.git",
      codeLink: "https://github.com/SheilatheOneI/Blog-app-with-ai-incorporation.git",
      category: "frontend",
    },
    {
      title: "Crowdfunding Platform",
      description:
        "A charity-focused crowdfunding website that enables users to view causes, make donations, and track fundraising progress in real-time. Built with vanilla web technologies focusing on core functionality and user engagement.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Web APIs"],
      image: "src/assets/images/charity.png",
      demoLink: "https://github.com/SheilatheOneI/Charity.git",
      codeLink: "https://github.com/SheilatheOneI/Charity.git",
      category: "frontend",
    },
  ];

  const categories = ["all", "frontend"];

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const projectVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="projects"
      className="py-20 bg-dark-primary relative overflow-hidden"
    >
      {/* Background decorative stars */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-24 left-16 text-orange-primary text-2xl">
          ✦
        </div>
        <div className="absolute top-80 left-32 text-orange-primary text-lg">
          ✦
        </div>
        <div className="absolute bottom-72 right-1/4 text-orange-primary text-xl">
          ✦
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={slideUpVariant}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-cream-primary mb-4 tracking-tight">
            My Projects
          </h2>
          <div className="w-24 h-1 bg-orange-primary mx-auto rounded-full"></div>
          <p className="mt-6 text-cream-primary/80 max-w-2xl mx-auto">
            Here are some of the projects I've worked on. Each project showcases
            different skills and technologies.
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300
                ${
                  activeCategory === category
                    ? "bg-orange-primary text-white shadow-lg"
                    : "bg-cream-primary text-dark-primary hover:bg-orange-primary hover:text-white border border-orange-primary/30"
                }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </motion.button>
          ))}
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={index}
              variants={projectVariants}
              className="group bg-cream-primary rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-orange-primary/20 relative"
              whileHover={{ y: -5 }}
            >
              {/* Orange rectangle accent */}
              <div className="absolute -top-6 -left-6 w-32 h-24 bg-orange-primary rounded-lg opacity-80 -rotate-6 z-0"></div>
              <div className="relative h-60 overflow-hidden z-10">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition duration-300 rounded-t-xl"
                  whileHover={{ scale: 1.1 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-xl">
                  <div className="absolute bottom-0 left-0 right-0 p-6 flex space-x-3">
                    <motion.a
                      href={project.demoLink}
                      className="px-4 py-2 bg-orange-primary text-white text-sm font-semibold rounded-lg hover:shadow-lg transition duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Live Demo
                    </motion.a>
                    <motion.a
                      href={project.codeLink}
                      className="px-4 py-2 bg-white/90 text-dark-primary text-sm font-semibold rounded-lg hover:bg-orange-primary hover:text-white transition duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      View Code
                    </motion.a>
                  </div>
                </div>
              </div>
              <div className="p-6 relative z-10">
                <h3 className="text-xl font-black text-dark-primary mb-2 group-hover:text-orange-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-dark-primary/80 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-orange-primary/10 text-dark-primary text-xs font-semibold rounded-full border border-orange-primary/30 hover:bg-orange-primary/30 hover:text-white transition-all duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
