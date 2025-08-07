import React, { useState, useEffect } from "react";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10);
      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [prevScrollPos]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header
      className={`fixed w-full bg-dark-primary/95 backdrop-blur-sm border-b border-dark-secondary z-50 transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-white">
              <span className="text-orange-primary">✦</span> PORTFOLIO
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a
              href="#about"
              className="text-white hover:text-orange-primary transition duration-300 font-medium"
            >
              About me
            </a>
            <a
              href="#resume"
              className="text-white hover:text-orange-primary transition duration-300 font-medium"
            >
              Resume
            </a>
            <a
              href="#projects"
              className="text-white hover:text-orange-primary transition duration-300 font-medium"
            >
              Work
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="bg-orange-primary hover:bg-orange-secondary text-white px-6 py-2 rounded-full font-medium transition duration-300 transform hover:scale-105"
            >
              Say hi there!
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white hover:text-orange-primary focus:outline-none"
            >
              <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M18.278 16.864a1 1 0 0 1-1.414 1.414l-4.829-4.828-4.828 4.828a1 1 0 0 1-1.414-1.414l4.828-4.829-4.828-4.828a1 1 0 0 1 1.414-1.414l4.829 4.828 4.828-4.828a1 1 0 1 1 1.414 1.414l-4.828 4.829 4.828 4.828z"
                  />
                ) : (
                  <path
                    fillRule="evenodd"
                    d="M4 5h16a1 1 0 0 1 0 2H4a1 1 0 1 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2zm0 6h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2z"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="mt-4 md:hidden">
            <div className="flex flex-col space-y-4">
              <a
                href="#about"
                className="text-white hover:text-orange-primary transition duration-300"
              >
                About me
              </a>
              <a
                href="#resume"
                className="text-white hover:text-orange-primary transition duration-300"
              >
                Resume
              </a>
              <a
                href="#projects"
                className="text-white hover:text-orange-primary transition duration-300"
              >
                Work
              </a>
              <a
                href="#contact"
                className="bg-orange-primary hover:bg-orange-secondary text-white px-6 py-2 rounded-full font-medium transition duration-300 text-center"
              >
                Say hi there!
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
