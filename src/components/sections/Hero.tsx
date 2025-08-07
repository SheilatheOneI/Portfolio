const FloatingHeroSection = () => {
  return (
    <div
      id="resume"
      className="min-h-screen bg-orange-100 relative overflow-hidden"
    >
      {/* Main Header (Top Navigation reused) */}
      <header className="flex justify-between items-center p-4 md:p-6 bg-orange-100 border-b border-orange-500 sticky top-0 z-50">
        <div className="text-lg md:text-xl font-bold text-orange-600 tracking-tight">
          ACHIQUE
        </div>
        <div className="flex items-center space-x-3 md:space-x-4">
          <button className="w-7 h-7 md:w-8 md:h-8 bg-white rounded-full flex items-center justify-center hover:bg-orange-200 transition-colors">
            <svg
              className="w-3 h-3 md:w-4 md:h-4 text-orange-600"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                clipRule="evenodd"
              />
            </svg>
          </button>
          <button className="w-7 h-7 md:w-8 md:h-8 flex flex-col justify-center items-center space-y-0.5 md:space-y-1">
            <span className="w-4 md:w-5 h-0.5 bg-orange-600"></span>
            <span className="w-4 md:w-5 h-0.5 bg-orange-600"></span>
            <span className="w-4 md:w-5 h-0.5 bg-orange-600"></span>
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <div className="px-4 md:px-8 lg:px-12 py-6 md:py-8 max-w-7xl mx-auto">
        {/* Desktop Layout */}
        <div className="hidden lg:flex items-center justify-between space-x-8">
          {/* Left Side - Vertical Line and Content */}
          <div className="flex items-start space-x-8">
            {/* Vertical Line with Decorations */}
            <div className="flex relative flex-col items-center h-96 flex-shrink-0">
              {/* Top Circle */}
              <div className="w-3 h-3 bg-gray-300 rounded-full mb-2"></div>

              {/* Vertical Line */}
              <div className="w-0.5 bg-gray-300 flex-1 relative">
                {/* Dots along the line */}
                <div className="absolute -left-1 top-16 w-2 h-2 bg-gray-400 rounded-full"></div>
                <div className="absolute -left-1 top-32 w-2 h-2 bg-gray-400 rounded-full"></div>
                <div className="absolute -left-1 top-48 w-2 h-2 bg-gray-400 rounded-full"></div>
              </div>

              {/* Bottom Circle */}
              <div className="w-3 h-3 bg-gray-300 rounded-full mt-2"></div>

              {/* Bottom Decorative Dots */}
              <div className="absolute -bottom-8 flex space-x-1">
                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 max-w-md">
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-2">HELLO, MY NAME IS</p>
                <h1 className="text-5xl font-bold mb-2">
                  <span className="text-teal-500">SHEILA</span>{" "}
                  <span className="text-gray-800">ACHIENG OWUOR</span>
                </h1>
                <p className="text-lg text-gray-700 font-medium">
                  I am a{" "}
                  <span className="text-teal-500">Frontend Developer</span>
                </p>
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Recent Business Information Technology graduate from Africa
                Nazarene University, specializing in frontend development with
                React, TypeScript, and modern web technologies. I transform
                concepts into responsive, user-friendly digital experiences.
              </p>

              {/* Social Icons */}
              <div className="flex space-x-4 mb-6">
                <a
                  href="#"
                  className="w-8 h-8 bg-gray-800 text-white rounded flex items-center justify-center hover:bg-gray-700 transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-8 h-8 bg-gray-800 text-white rounded flex items-center justify-center hover:bg-gray-700 transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.548-1.378l-.692 2.644c-.249.943-.926 2.124-1.378 2.794 1.039.32 2.131.492 3.269.492C18.624 24.013 24.013 18.624 24.013 11.987 24.013 5.367 18.624.001 12.017.001z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-8 h-8 bg-gray-800 text-white rounded flex items-center justify-center hover:bg-gray-700 transition-colors"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
              </div>

              {/* Buttons */}
              <div className="flex space-x-4">
                <a
                  href="/CV_SHEILAachieng.pdf"
                  download="CV_SHEILAachieng.pdf"
                  className="bg-gray-800 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-700 transition-colors inline-flex items-center"
                >
                  DOWNLOAD CV
                </a>
                <a
                  href="#skills"
                  className="border border-gray-300 text-gray-700 px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors inline-flex items-center"
                >
                  MY SKILLS
                </a>
              </div>
            </div>
          </div>

          {/* Profile Image and Badges - Center */}
          <div className="relative flex flex-col items-center">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden bg-orange-200 relative">
                <img
                  src="src/assets/images/profile pic.png"
                  alt="Profile Picture"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Experience Badge - right side */}
              <div className="absolute top-[70%] right-0 translate-x-1/2 -translate-y-1/2 bg-gray-800 text-white px-6 py-2 rounded-full text-xs font-medium shadow-lg border-2 border-white flex items-center justify-center">
                <div className="text-center">
                  <div className="text-base font-bold">2025</div>
                  <div className="uppercase tracking-wide leading-tight text-xs">
                    BIT
                    <br />
                    Graduate
                  </div>
                </div>
              </div>
              {/* Projects Badge - left side */}
              <div className="absolute top-[70%] left-0 -translate-x-1/2 -translate-y-1/2 bg-gray-800 text-white px-6 py-2 rounded-full text-xs font-medium shadow-lg border-2 border-white flex items-center justify-center">
                <div className="text-center">
                  <div className="text-base font-bold">330</div>
                  <div className="uppercase tracking-wide leading-tight text-xs">
                    Completed
                    <br />
                    Projects
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative Dots */}
            <div className="absolute -top-4 -left-4">
              <div className="grid grid-cols-4 gap-2">
                {[...Array(16)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1 h-1 bg-gray-300 rounded-full"
                  ></div>
                ))}
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4">
              <div className="grid grid-cols-4 gap-2">
                {[...Array(16)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1 h-1 bg-gray-300 rounded-full"
                  ></div>
                ))}
              </div>
            </div>

            <div className="absolute top-1/2 -left-8 transform -translate-y-1/2">
              <div className="grid grid-cols-1 gap-2">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                  ></div>
                ))}
              </div>
            </div>

            <div className="absolute top-1/2 -right-8 transform -translate-y-1/2">
              <div className="grid grid-cols-1 gap-2">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                  ></div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side Icons */}
          <div className="flex flex-col space-y-6 items-center">
            <button className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <button className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <button className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
            <button className="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Layout */}
        <div className="lg:hidden">
          {/* Profile Image Section - Appears First */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="w-60 h-60 sm:w-72 sm:h-72 rounded-full overflow-hidden bg-orange-200 relative">
                <img
                  src="src/assets/images/profile pic.png"
                  alt="Profile Picture"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Experience Badge - right side */}
              <div className="absolute top-[70%] right-0 translate-x-1/2 -translate-y-1/2 bg-gray-800 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-medium shadow-lg border-2 border-white flex items-center justify-center">
                <div className="text-center">
                  <div className="text-sm sm:text-base font-bold">12+</div>
                  <div className="uppercase tracking-wide leading-tight text-xs">
                    Years of
                    <br />
                    Experience
                  </div>
                </div>
              </div>
              {/* Projects Badge - left side */}
              <div className="absolute top-[70%] left-0 -translate-x-1/2 -translate-y-1/2 bg-gray-800 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-medium shadow-lg border-2 border-white flex items-center justify-center">
                <div className="text-center">
                  <div className="text-sm sm:text-base font-bold">4+</div>
                  <div className="uppercase tracking-wide leading-tight text-xs">
                    Major
                    <br />
                    Projects
                  </div>
                </div>
              </div>

              {/* Decorative Dots for tablet */}
              <div className="hidden sm:block absolute -top-4 -left-4">
                <div className="grid grid-cols-4 gap-2">
                  {[...Array(16)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 h-1 bg-gray-300 rounded-full"
                    ></div>
                  ))}
                </div>
              </div>

              <div className="hidden sm:block absolute -bottom-4 -right-4">
                <div className="grid grid-cols-4 gap-2">
                  {[...Array(16)].map((_, i) => (
                    <div
                      key={i}
                      className="w-1 h-1 bg-gray-300 rounded-full"
                    ></div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Section */}
          <div className="text-center mb-12">
            <div className="mb-6">
              <p className="text-xs sm:text-sm text-gray-600 mb-2">
                HELLO, MY NAME IS
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">
                <span className="text-teal-500">SHEILA</span>{" "}
                <span className="text-gray-800">ACHIENG OWUOR</span>
              </h1>
              <p className="text-base sm:text-lg text-gray-700 font-medium">
                I am a <span className="text-teal-500">Frontend Developer</span>
              </p>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed mb-6 px-4 sm:px-0 max-w-md mx-auto">
              Recent Business Information Technology graduate from Africa
              Nazarene University, specializing in frontend development with
              React, TypeScript, and modern web technologies. I transform
              concepts into responsive, user-friendly digital experiences.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col space-y-2 mb-6 items-center text-sm text-gray-600">
              <a
                href="tel:+254748461234"
                className="hover:text-teal-500 transition-colors flex items-center"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                0748 461 234
              </a>
              <a
                href="mailto:achiengshila07@gmail.com"
                className="hover:text-teal-500 transition-colors flex items-center"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                achiengshila07@gmail.com
              </a>
              <a
                href="https://github.com/SheilatheOneI"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-teal-500 transition-colors flex items-center"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                github.com/SheilatheOneI
              </a>
              <span className="flex items-center">
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Nairobi, Kenya
              </span>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 justify-center">
              <button className="bg-gray-800 text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-700 transition-colors flex items-center">
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                DOWNLOAD CV
              </button>
              <a
                href="#skills"
                className="border border-gray-300 text-gray-700 px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors flex items-center"
              >
                <svg
                  className="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
                MY SKILLS
              </a>
            </div>
          </div>

          {/* Bottom Navigation Elements - Horizontal Layout */}
          <div className="flex justify-between items-center px-4 sm:px-8">
            {/* Left Side - Horizontal Decorative Elements */}
            <div className="flex items-center space-x-3">
              {/* Horizontal line with dots */}
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <div className="w-12 sm:w-16 h-0.5 bg-gray-300"></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full"></div>
                <div className="w-8 sm:w-12 h-0.5 bg-gray-300"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              </div>

              {/* Small decorative dots */}
              <div className="flex space-x-1">
                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
              </div>
            </div>

            {/* Right Side - Action Icons Horizontal */}
            <div className="flex space-x-3 sm:space-x-4">
              <button className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              <button className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              <button className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              <button className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors">
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Watermark at the bottom */}
      <div className="absolute bottom-0 left-0 w-full flex justify-center select-none pointer-events-none z-0">
        <span
          className="w-full text-[12vw] sm:text-[10vw] md:text-[8vw] lg:text-[6vw] xl:text-[5vw] font-extrabold italic text-orange-200 opacity-15 tracking-widest text-center whitespace-nowrap"
          style={{
            fontFamily: "Brush Script MT, Pacifico, cursive, sans-serif",
            letterSpacing: "0.25em",
            lineHeight: 1,
            marginBottom: "1rem",
          }}
        >
          frontend developer
        </span>
      </div>
    </div>
  );
};

export default FloatingHeroSection;
