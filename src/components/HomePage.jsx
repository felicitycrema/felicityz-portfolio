import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Projects from "./Projects";
import ContactUs from "./ContactUs";
import MotivationalBanner from "./MotivationalBanner.jsx";
import Services from "./Services.jsx";
import AboutMe from "./AboutMe.jsx";
import Questions from "./Questions";

const HomePage = () => {
  const [showContactModal, setShowContactModal] = useState(false);

  const openContactModal = () => {
    setShowContactModal(true);
  };

  const closeContactModal = () => {
    setShowContactModal(false);
  };

  return (
    <>
      <Header />
      {/* <MotivationalBanner /> */}
      <section
        id="introduction"
        className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden"
        style={{
          background:
            "radial-gradient(ellipse at top left, #232526 0%, #0f2027 100%)",
        }}
      >
        {/* Decorative network lines (placeholder for effect) */}
        <div className="absolute inset-0 pointer-events-none z-0">
          {/* You can use a canvas or SVG for animated network lines here */}
          {/* For now, just a subtle overlay */}
          <div className="w-full h-full opacity-20" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 px-6 py-16">
          {/* Left: Text */}
          <div className="text-white max-w-lg">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">
              Hi,
              <br />
              I'm <span className="text-red-600">Felicity</span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              Fullstack Web Developer
            </h2>
            <a
              href="#contacts"
              className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded transition-colors mb-8"
            >
              Contact Me
            </a>
            <div className="flex items-center gap-4 mt-4">
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-blue-400 text-xl"
                aria-label="LinkedIn"
              >
                <i className="fab fa-linkedin-in"></i>
                <span className="sr-only">LinkedIn</span>
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-gray-400 text-xl"
                aria-label="GitHub"
              >
                <i className="fab fa-github"></i>
                <span className="sr-only">GitHub</span>
              </a>
            </div>
          </div>
          {/* Right: Profile Image */}
          <div className="flex-shrink-0">
            {/* <div className="w-64 h-64 md:w-80 md:h-80 bg-gray-800 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] overflow-hidden shadow-lg border-4 border-gray-700">
              <img
                src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=facearea&w=400&h=400&facepad=2"
                alt="Felicity - React.js Developer"
                className="object-cover w-full h-full"
              />
            </div> */}
            <div className="w-64 h-64 md:w-80 md:h-80 bg-gray-800 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] overflow-hidden shadow-lg border-4 border-gray-700">
              <img
                src="./assets/supehost.png" // Update to your actual file name and ensure it's in the public/assets folder
                alt="Felicity - Fullstack Web Developer"
                className="object-cover w-full h-full"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/320";
                }} // optional fallback
              />
            </div>
          </div>
        </div>
      </section>
      <AboutMe />
      <Services />
      <Projects />
      <div className="relative">
        <Footer onGetQuoteClick={openContactModal} />
        {/* Contact Modal positioned relative to Footer */}
        {showContactModal && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50 p-4 pb-8">
            <div className="bg-white rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center p-4 border-b">
                <h2 className="text-xl font-bold text-gray-800">Get a Quote</h2>
                <button
                  onClick={closeContactModal}
                  className="text-gray-500 hover:text-gray-700 text-xl font-bold"
                >
                  ×
                </button>
              </div>
              {/* <div id="question">
                <Questions />
              </div> */}
              <div className="p-4">
                <ContactUs />
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default HomePage;
