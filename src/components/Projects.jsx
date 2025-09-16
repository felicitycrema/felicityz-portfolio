import React from "react";

const projects = [
  {
    image:
      "https://www.tiisetsomaloma.co.za/wp-content/uploads/2024/05/How-to-Sell-on-Amazon.png",
    title: "Portfolio Website",
    description:
      "A modern portfolio website built with React and Tailwind CSS.",
    live: "https://app-dcd70.web.app/home",
    github: "https://github.com/yourusername/portfolio",
  },
  {
    image:
      "https://escapology.co.za/wp-content/uploads/2020/07/Pricing-Beauty-Salon-Services-JohannesburgWoodmead-Sandton-Sunninghill.png",
    title: "Nail & Beaty Appointment App",
    description:
      "A simple and intuitive appointment app with real-time scheduling dates API.",
    live: "https://q3contacts-3b8ad.web.app",
    github: "https://github.com/felicitycrema/scheduling",
  },

  {
    image:
      "https://res.cloudinary.com/dsqtlxsid/image/upload/v1758057778/header_img_gvrqxh.png",
    title: "Outpatient Management App",
    description: "A Doctors Appointment App",
    live: "https://felicity-outpatient-app.netlify.app/",
    github: "https://github.com/felicitycrema/felicity-outpatient-app",
  },
  {
    image:
      "https://static1.howtogeekimages.com/wordpress/wp-content/uploads/2023/11/25-1.png",
    title: "Streaming Services",
    description: "Youtube clone",
    live: "https://felicityzitha-streaming-services-yout.netlify.app/",
    github: "https://github.com/felicitycrema/Felicity-Youtube-1",
  },
  {
    image:
      "https://miro.medium.com/v2/resize:fit:2000/1*s2P8jpI8ou-ioUI9gt6RjQ.jpeg",
    title: "Random Quote Machine",
    description: "A quote machine built with React and Tailwind CSS.",
    // live: "https://random-quotes-react.web.app",
    live: "https://felicity-random-quote-machine.netlify.app",
    github: "https://github.com/felicitycrema/felicity-random-quote-machine",
  },
  {
    image:
      "https://img.poki-cdn.com/cdn-cgi/image/q=78,scq=50,width=314,height=314,fit=cover,f=auto/b72f31aa574acaa5cbf6b6c69104c988/tictactoe.png",
    title: "Tic-Tac-Toe Game",
    description: "A Tic-Tac-Toe Game built with React.",
    // live: "https://random-quotes-react.web.app",
    live: "https://t2tictactoe-felicityz.netlify.app/",
    github: "https://github.com/felicitycrema/two-tic",
  },
];

const ProjectCard = ({ image, title, description, live, github }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
    <img src={image} alt={title} className="w-full h-64 object-cover" />
    <div className="p-5">
      <h3 className="text-xl font-bold mb-2 text-gray-800">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <div className="flex gap-4">
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-blue-600 hover:underline font-medium"
          aria-label={`View ${title} live`}
        >
          🌐 View Live
        </a>
        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-gray-700 hover:underline font-medium"
          aria-label={`View ${title} source code on GitHub`}
        >
          &lt;/&gt; View Code
        </a>
      </div>
    </div>
  </div>
);

const Projects = () => (
  <section
    id="projects"
    className="py-16 px-4 bg-gray-100 min-h-screen flex flex-col items-center"
  >
    <h2 className="text-4xl font-bold mb-10 text-gray-800">Projects</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl">
      {projects.map((project, idx) => (
        <ProjectCard key={idx} {...project} />
      ))}
    </div>
  </section>
);

export default Projects;

// import React from "react";

// const projects = [
//   {
//     image: "https://app-dcd70.web.app/home",
//     title: "Portfolio Website",
//     description:
//       "A modern portfolio website built with React and Tailwind CSS.",
//     github: "https://github.com/yourusername/portfolio",
//   },
//   {
//     image: "https://q3contacts-3b8ad.web.app",
//     title: "Task Manager App",
//     description:
//       "A simple and intuitive task manager with drag-and-drop features.",
//     github: "https://github.com/felicitycrema/scheduling",
//   },
//   {
//     image:
//       "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
//     title: "Weather Dashboard",
//     description:
//       "A weather dashboard that shows real-time weather data using OpenWeatherMap API.",
//     github: "https://github.com/yourusername/weather-dashboard",
//   },
//   {
//     image:
//       "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80",
//     title: "Portfolio Website",
//     description:
//       "A modern portfolio website built with React and Tailwind CSS.",
//     github: "https://github.com/yourusername/portfolio",
//   },
//   {
//     image:
//       "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
//     title: "Task Manager App",
//     description:
//       "I offer custom AI web application development services, leveraging my expertise as both a full-stack and front-end developer.",
//     github: "https://github.com/yourusername/task-manager",
//   },
//   {
//     image:
//       "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
//     title: "Weather Dashboard",
//     description:
//       "A weather dashboard that shows real-time weather data using OpenWeatherMap API.",
//     github: "https://github.com/yourusername/weather-dashboard",
//   },
//   {
//     image:
//       "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80",
//     title: "Task Manager App",
//     description:
//       "A simple and intuitive task manager with drag-and-drop features.",
//     github: "https://github.com/yourusername/task-manager",
//   },
//   {
//     image:
//       "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
//     title: "Weather Dashboard",
//     description:
//       "A weather dashboard that shows real-time weather data using OpenWeatherMap API.",
//     github: "https://github.com/yourusername/weather-dashboard",
//   },
//   {
//     image:
//       "https://miro.medium.com/v2/resize:fit:2000/1*s2P8jpI8ou-ioUI9gt6RjQ.jpeg",
//     title: "Random Quote Machine",
//     description: "A quote machine built with React and Tailwind CSS.",
//     github: "https://github.com/yourusername/weather-dashboard",
//   },
// ];

// const ProjectCard = ({ image, title, description, github }) => (
//   <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
//     <a
//       href={github}
//       target="_blank"
//       rel="noopener noreferrer"
//       className="block"
//     >
//       <img src={image} alt={title} className="w-full h-48 object-cover" />
//       <div className="p-5">
//         <h3 className="text-xl font-bold mb-2 text-gray-800">{title}</h3>
//         <p className="text-gray-600 mb-4">{description}</p>
//         <span className="inline-flex items-center text-blue-600 hover:underline font-medium">
//           View on GitHub
//           <svg
//             className="ml-2 w-5 h-5"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             viewBox="0 0 24 24"
//           >
//             <path d="M14 3h7v7" />
//             <path d="M5 19l16-16" />
//           </svg>
//         </span>
//       </div>
//     </a>
//   </div>
// );

// const Projects = () => (
//   <section
//     id="projects"
//     className="py-16 px-4 bg-gray-100 min-h-screen flex flex-col items-center"
//   >
//     <h2 className="text-4xl font-bold mb-10 text-gray-800">Projects</h2>
//     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl">
//       {projects.map((project, idx) => (
//         <ProjectCard key={idx} {...project} />
//       ))}
//     </div>
//   </section>
// );

// export default Projects;
