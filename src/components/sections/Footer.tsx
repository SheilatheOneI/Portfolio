import React from "react";
import { motion } from "framer-motion";
import { FaHeart, FaGithub, FaLinkedin,  FaTiktok } from "react-icons/fa";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <FaGithub size={20} />,
      url: "https://github.com/SheilatheOneI",
      label: "GitHub",
    },
    {
      icon: <FaLinkedin size={20} />,
      url: "https://www.linkedin.com/in/sheila-owuor-45a976378 ",
      label: "LinkedIn",
    },
    { icon: <FaTiktok size={20} />, url: "https://www.tiktok.com/@th3yluv_shila", label: "Tiktok" },
  ];

  return (
    <footer className="relative py-12 bg-dark-secondary overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 text-orange-primary text-xl">
          ✦
        </div>
        <div className="absolute bottom-10 right-10 text-orange-secondary text-lg">
          ✦
        </div>
      </div>
      <div className="container mx-auto px-6 relative">
        <div className="flex flex-col items-center">
          {/* Logo */}
          <div className="mb-8">
            <span className="text-3xl font-bold text-white">
              <span className="text-orange-primary">✦</span> Sheila Achieng
            </span>
          </div>

          {/* Social Links */}
          <div className="flex space-x-8 mb-8">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-orange-primary transition-colors duration-300 p-3 bg-dark-primary rounded-full"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label={link.label}
              >
                {link.icon}
              </motion.a>
            ))}
          </div>

          {/* Navigation Links */}
          <nav className="mb-8">
            <ul className="flex flex-wrap justify-center gap-8 text-sm">
              <li>
                <a
                  href="#home"
                  className="text-white hover:text-orange-primary transition-colors duration-300 font-medium"
                >
                  About me
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-white hover:text-orange-primary transition-colors duration-300 font-medium"
                >
                  Resume
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="text-white hover:text-orange-primary transition-colors duration-300 font-medium"
                >
                  Work
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-white hover:text-orange-primary transition-colors duration-300 font-medium"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Copyright */}
          <div className="text-center text-gray-400 flex items-center justify-center">
            <p>© {currentYear} Sheila Codes. Built with</p>
            <FaHeart className="mx-2 text-orange-primary" />
            <p>using React & Tailwind</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
