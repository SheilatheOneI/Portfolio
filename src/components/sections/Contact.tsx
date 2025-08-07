import React from "react";
import { motion } from "framer-motion";
import {
  useScrollAnimation,
  slideUpVariant,
} from "../../hooks/useScrollAnimation";
import { FaLinkedin, FaInstagram, FaTiktok } from "react-icons/fa";

const Contact: React.FC = () => {
  const [ref, controls] = useScrollAnimation();

  const contactMethods = [
    // {
    //   icon: <FaEnvelope className="text-4xl text-vibrant-purple" />,
    //   title: "Email",
    //   value: "achiengshila07@gmail.com",
    //   link: "mailto:achiengshila07@gmail.com",
    // },
    {
      icon: <FaLinkedin className="text-4xl text-vibrant-cyan" />,
      title: "LinkedIn",
      value: "Connect with me",
      link: "https://www.linkedin.com/in/sheila-owuor-45a976378 ",
    },
    // {
    //   icon: <FaGithub className="text-4xl text-vibrant-pink" />,
    //   title: "GitHub",
    //   value: "SheilatheOneI",
    //   link: "https://github.com/SheilatheOneI",
    // },
    {
      icon: <FaInstagram className="text-4xl text-vibrant-orange" />,
      title: "Instagram",
      value: "@th3yluv_shila",
      link: "https://www.instagram.com/th3yluv_shila",
    },
    {
      icon: <FaTiktok className="text-4xl text-vibrant-orange" />,
      title: "TikTok",
      value: "@th3yluv_shila",
      link: "https://www.tiktok.com/@th3yluv_shila",
    },
  ];

  const formVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="contact"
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
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-orange-primary mx-auto rounded-full"></div>
          <p className="mt-6 text-cream-primary/80 max-w-2xl mx-auto">
            I'm always open to new opportunities and collaborations. Feel free
            to reach out!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Methods */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {contactMethods.map((method, index) => (
              <motion.a
                key={index}
                href={method.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 bg-cream-primary rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-orange-primary/20 flex flex-col items-center text-center space-y-3"
                variants={formVariants}
                whileHover={{ y: -5 }}
              >
                <div className="flex flex-col items-center text-center space-y-3">
                  {method.icon}
                  <h3 className="font-semibold text-dark-primary">
                    {method.title}
                  </h3>
                  <p className="text-dark-primary/80 group-hover:text-orange-primary transition-colors">
                    {method.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Contact Form */}
          <motion.form
            variants={formVariants}
            className="bg-cream-primary p-8 rounded-xl shadow-lg border border-orange-primary/20"
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const subject = encodeURIComponent("Portfolio Contact Form");
              const body = encodeURIComponent(`
Name: ${formData.get("name")}
Email: ${formData.get("email")}
Message: ${formData.get("message")}
              `);
              window.location.href = `mailto:achiengshila07@gmail.com?subject=${subject}&body=${body}`;
            }}
          >
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-bold text-dark-primary mb-2"
                >
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-orange-primary/20 focus:ring-2 focus:ring-orange-primary/20 focus:border-orange-primary transition-all duration-300 bg-white/80 text-dark-primary"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-bold text-dark-primary mb-2"
                >
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-orange-primary/20 focus:ring-2 focus:ring-orange-primary/20 focus:border-orange-primary transition-all duration-300 bg-white/80 text-dark-primary"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-bold text-dark-primary mb-2"
                >
                  Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-orange-primary/20 focus:ring-2 focus:ring-orange-primary/20 focus:border-orange-primary transition-all duration-300 bg-white/80 text-dark-primary"
                  placeholder="Your message here..."
                ></textarea>
              </div>
              <motion.button
                type="submit"
                className="w-full px-8 py-3 bg-orange-primary text-white rounded-lg font-bold hover:shadow-lg hover:bg-dark-primary transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Send Message
              </motion.button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
