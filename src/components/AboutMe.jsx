import React from "react";
import { useNavigate } from "react-router-dom";

const AboutMe = () => {
  const navigate = useNavigate();

  return (
    <section
      id="aboutme"
      className="bg-gray-100 dark:bg-gray-900 py-10 px-4 md:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 text-center">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
              <p className="font-semibold text-gray-700 dark:text-gray-300 mb-4">
                Skills:
              </p>
              <ul className="flex flex-wrap gap-2">
                {[
                  "HTML",
                  "CSS",
                  "git",
                  "JavaScript",
                  "Firebase",
                  "OOP",
                  "ReactJS",
                  "Restfull.API's",
                  "Redux",
                  "NodeJS",
                  "MongoDB",
                  "Express",
                ].map((skill) => (
                  <li
                    key={skill}
                    className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </li>
                ))}
              </ul>

              {/* 👇 New Skills Button */}
              <button onClick={() => navigate("/landing")}>
                Go to Landing Page
              </button>
            </div>
          </div>

          {/* Right Column */}
          {/* Right Column: Skills */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
            <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
              I am an experienced IT Technician with experience of working in
              the health industry as a technical project manager. I am a
              professional with a{" "}
              <strong>National Diploma in Computer Systems</strong> focused in
              <strong> Network Systems</strong>,{" "}
              <strong>Information Systems</strong>, and
              <strong> Software Engineering</strong> from the{" "}
              <strong>Vaal University of Technology</strong>.
              <p className="mt-12">
                I also have a two years experience working as a Software
                Developer specialising with {""}
                <strong>API development</strong> built in
                <strong>React, and Firebase.</strong>
              </p>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;

// import React from "react";

// const AboutMe = () => {
//   return (
//     <section
//       id="aboutme"
//       className="bg-gray-100 dark:bg-gray-900 py-10 px-4 md:px-8"
//     >
//       <div className="max-w-6xl mx-auto">
//         <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-6 text-center">
//           About Me
//         </h2>

//         <div className="grid md:grid-cols-2 gap-8">
//           {/* Left Column: Profile Info + Description */}
//           <div className="space-y-6">
//             <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md space-y-2">
//               {/* <p>
//                 <span className="font-semibold text-gray-700 dark:text-gray-300">
//                   Name:
//                 </span>{" "}
//                 Felicity Zitha
//               </p> */}
//               <p>
//                 <span className="font-semibold text-gray-700 dark:text-gray-300">
//                   Profile:
//                 </span>{" "}
//                 Full-Stack Developer | Part-time Worker
//               </p>
//               {/* <p>
//                 <span className="font-semibold text-gray-700 dark:text-gray-300">
//                   Email:
//                 </span>{" "}
//                 <a
//                   href="mailto:felicitycrema@gmail.com"
//                   className="text-blue-600 hover:underline"
//                 >
//                   felicitycrema@gmail.com
//                 </a>
//               </p> */}
//               {/* <p>
//                 <span className="font-semibold text-gray-700 dark:text-gray-300">
//                   Phone:
//                 </span>{" "}
//                 +27 843101579
//               </p> */}
//             </div>

//             <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
//               <navlink>
//                 <p className="font-semibold text-gray-700 dark:text-gray-300 mb-4">
//                   Skills:
//                 </p>
//               </navlink>
//               <ul className="flex flex-wrap gap-2">
//                 {[
//                   "HTML",
//                   "CSS",
//                   "git",
//                   "JavaScript",
//                   "Firebase",
//                   "OOP",
//                   "ReactJS",
//                   "Restfull.API's",
//                   "Redux",
//                   "NodeJS",
//                   "MongoDB",
//                   "Express",
//                 ].map((skill) => (
//                   <li
//                     key={skill}
//                     className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-100 px-3 py-1 rounded-full text-sm"
//                   >
//                     {skill}
//                   </li>
//                 ))}
//               </ul>
//               <p className="mt-12">
//                 The skill level is in the pudding! feel free to explore my
//                 recent projects.
//                 <a
//                   href="#projects"
//                   className="mt-12 inline-block bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2 rounded transition-colors mb-8"
//                 >
//                   Projects
//                 </a>
//               </p>
//             </div>
//           </div>

//           {/* Right Column: Skills */}
//           <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
//             <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
//               I am an experienced IT Technician with experience of working in
//               the health industry as a technical project manager. I am a
//               professional with a{" "}
//               <strong>National Diploma in Computer Systems</strong> focused in
//               <strong> Network Systems</strong>,{" "}
//               <strong>Information Systems</strong>, and
//               <strong> Software Engineering</strong> from the{" "}
//               <strong>Vaal University of Technology</strong>.
//               <p className="mt-12">
//                 I also have a two years experience working as a Software
//                 Developer specialising with {""}
//                 <strong>API development</strong> built in
//                 <strong> Nodejs, MongoDB, </strong>
//                 <strong>React, and Firebase.</strong>
//               </p>
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutMe;
