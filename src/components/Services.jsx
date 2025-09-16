import React from "react";

// Service data
const services = [
  {
    icon: (
      <a
        href="https://en.wikipedia.org/wiki/Light_bulb"
        target="_blank"
        rel="noopener noreferrer"
        className="text-yellow-500 hover:text-yellow-600"
        aria-label="Learn more about Fullstack AI-powered website development"
      >
        {/* Bulb Icon (SVG) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 2a7 7 0 017 7c0 2.386-1.053 4.09-2.13 5.32-.67.77-1.37 1.57-1.37 2.68v.5a1 1 0 01-1 1h-2a1 1 0 01-1-1v-.5c0-1.11-.7-1.91-1.37-2.68C6.053 13.09 5 11.386 5 9a7 7 0 017-7zm-2 18h4m-4 2h4"
          />
        </svg>
      </a>
    ),
    title: "Fullstack AI-powered website development",
    description:
      "I offer custom AI web application development services, leveraging my expertise as both a full-stack and front-end developer.",
  },
  {
    icon: (
      <a
        href="https://www.mongodb.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-green-600 hover:text-green-700"
        aria-label="Learn more about Node.js backend development"
      >
        {/* MongoDB Icon (SVG) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10"
          viewBox="0 0 32 32"
          fill="currentColor"
        >
          <path d="M16.6 2.1c-.2-.3-.5-.3-.7 0-.2.2-5.1 7.2-5.1 13.2 0 5.2 3.2 8.2 4.2 9.1v3.2c0 .2.1.4.3.5.1.1.2.1.3.1s.2 0 .3-.1c.2-.1.3-.3.3-.5v-3.2c1-.9 4.2-3.9 4.2-9.1 0-6-4.9-13-5.1-13.2zm-.3 21.2c-1.1-1-3.7-3.7-3.7-8 0-5.2 4.1-11.5 4-11.5.1.1 4 6.3 4 11.5 0 4.3-2.6 7-3.7 8z" />
        </svg>
      </a>
    ),
    title: "Node.js Developer for APIs & Backend",
    description:
      "I specialize in building robust and scalable backend systems using Node.js, including API development, server-side logic, and database integration.",
  },
  {
    icon: (
      <a
        href="https://firebase.google.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-orange-500 hover:text-orange-600"
        aria-label="Learn more about Firebase Auth & Integration"
      >
        {/* Firebase Icon (SVG) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10"
          viewBox="0 0 32 32"
          fill="currentColor"
        >
          <path d="M6.5 23.5l4.5-15.5c.2-.7 1.1-.8 1.4-.2l3.6 7.2-2.2 4.2-7.3 4.3zm5.7-16.7c.3-.6 1.1-.6 1.4 0l3.7 7.3-2.2 4.2-2.9-11.5zm3.7 7.3l3.7-7.3c.3-.6 1.1-.6 1.4 0l7.2 15.5-12.3-8.2zm-9.9 17.1c-.3.5.2 1.1.8.9l23.6-8.2c.6-.2.7-1 .2-1.3l-11.8-7.9-12.8 16.5z" />
        </svg>
      </a>
    ),
    title: "Firebase Auth & Integration",
    description:
      "I offer implementation of Firebase services, including Firebase Studio, Authentication, Firestore Database, Storage, and Cloud Functions.",
  },
  {
    icon: (
      <a
        href="https://developer.mozilla.org/en-US/docs/Learn/Tools_and_testing/Client-side_JavaScript_frameworks/Introduction"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-500 hover:text-blue-600"
        aria-label="Learn more about API Development & Integration"
      >
        {/* Frontend Tools Icon (SVG) */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <rect x="3" y="3" width="7" height="7" rx="2" fill="currentColor" />
          <rect x="14" y="3" width="7" height="7" rx="2" fill="currentColor" />
          <rect x="14" y="14" width="7" height="7" rx="2" fill="currentColor" />
          <rect x="3" y="14" width="7" height="7" rx="2" fill="currentColor" />
        </svg>
      </a>
    ),
    title: "API Development & Integration",
    description:
      "Need help with APIs? I can develop custom APIs or integrate any third-party service into your application.",
  },
];

// Service Card component
const ServiceCard = ({ icon, title, description }) => (
  <div className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center hover:shadow-2xl transition-shadow duration-300">
    <div className="mb-4">{icon}</div>
    <h3 className="text-xl font-bold mb-2 text-gray-800">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

// Main Services component
const Services = () => (
  <section
    id="services"
    className="py-16 px-4 bg-gray-50 min-h-[60vh] flex flex-col items-center"
  >
    <h2 className="text-4xl font-bold mb-10 text-gray-800">Services</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 w-full max-w-4xl">
      {services.map((service, idx) => (
        <ServiceCard key={idx} {...service} />
      ))}
    </div>
  </section>
);

export default Services;
