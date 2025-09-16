import React from "react";
import LanguageIcon from "@mui/icons-material/Language";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter"; // ✅ Correct replacement for X
import InstagramIcon from "@mui/icons-material/Instagram";

const Footer = ({ onGetQuoteClick }) => {
  return (
    <footer>
      {/* Top Section */}
      <div id="contacts" className="bg-[#232323] text-white py-12 px-4 md:px-0">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
          {/* Left: Email */}
          <div className="flex-1 flex flex-col items-center md:items-start mb-8 md:mb-0">
            <span className="text-lg font-semibold mb-2">
              crema.zitha@gmail.com
            </span>
          </div>

          {/* Center: Main CTA */}
          <div className="flex-1 flex flex-col items-center">
            <span className="text-gray-400 mb-2 text-sm">Your cup of tea?</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
              Let's start
            </h2>
            <button
              onClick={onGetQuoteClick}
              className="bg-transparent border border-white rounded-full px-8 py-3 text-white font-semibold hover:bg-white hover:text-[#232323] transition-colors cursor-pointer"
            >
              Get a quote
            </button>
          </div>

          {/* Right: Phone and Social */}
          <div className="flex-1 flex flex-col items-center md:items-end">
            <span className="text-lg font-bold mb-2">+27 81 352 0005</span>
            <div className="flex items-center gap-4 mb-2">
              <span className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-500">
                <svg
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M2 12l19-7-7 19-2-8-8-2z" />
                </svg>
              </span>
            </div>
            <span className="text-xs text-gray-400">South Africa</span>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-gray-300 border-t mt-0 mb-2 pt-6 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto space-y-4 md:space-y-0 px-4">
        {/* Left text */}
        <div className="text-center md:text-left">
          &copy; {new Date().getFullYear()} Zoez, Inc —
          <span className="mx-1 hover:underline cursor-pointer">Privacy</span>—
          <span className="mx-1 hover:underline cursor-pointer">Terms</span>—
          <span className="mx-1 hover:underline cursor-pointer">Sitemap</span>
        </div>

        {/* Language & Currency */}
        <div className="flex items-center gap-2">
          <LanguageIcon fontSize="small" className="text-gray-600" />
          <span className="underline text-blue-600 cursor-pointer">
            English (US)
          </span>
          <AttachMoneyIcon fontSize="small" className="text-gray-600" />
          <span className="underline text-blue-600 cursor-pointer">R</span>
        </div>

        {/* Social Icons */}
        <div className="flex gap-3 text-gray-700 text-xl">
          <FacebookIcon className="cursor-pointer hover:text-blue-600" />
          <TwitterIcon className="cursor-pointer hover:text-black" />
          <InstagramIcon className="cursor-pointer hover:text-pink-500" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;

// import React from "react";
// import LanguageIcon from "@mui/icons-material/Language";
// import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
// import FacebookIcon from "@mui/icons-material/Facebook";
// import XIcon from "@mui/icons-material/X";
// import InstagramIcon from "@mui/icons-material/Instagram";

// const Footer = ({ onGetQuoteClick }) => {
//   return (
//     <footer

//     >
//       <div   className="bg-[#232323] text-white py-12 px-4 md:px-0" id="contacts" className="max-w-5xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
//         {/* Left: Email */}
//         <div className="flex-1 flex flex-col items-center md:items-start mb-8 md:mb-0">
//           <span className="text-lg font-semibold mb-2">
//             crema.zitha@gmail.com
//           </span>
//         </div>
//         {/* Center: Main CTA */}
//         <div className="flex-1 flex flex-col items-center">
//           <span className="text-gray-400 mb-2 text-sm">Your cup of tea?</span>
//           <h2 className="text-4xl md:text-5xl font-bold mb-6 text-center">
//             Let's start
//           </h2>
//           <button
//             onClick={onGetQuoteClick}
//             className="bg-transparent border border-white rounded-full px-8 py-3 text-white font-semibold hover:bg-white hover:text-[#232323] transition-colors cursor-pointer"
//           >
//             Get a quote
//           </button>
//         </div>
//         </div>
//         {/* Right: Phone and Social */}
//         <div className="flex-1 flex flex-col items-center md:items-end">
//           <span className="text-lg font-bold mb-2">+27 81 352 0005</span>
//           <div className="flex items-center gap-4 mb-2">
//             {/* Placeholder for a circular icon, e.g., a paper plane or location */}
//             <span className="w-10 h-10 flex items-center justify-center rounded-full border border-gray-500">
//               <svg
//                 width="20"
//                 height="20"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 viewBox="0 0 24 24"
//               >
//                 <path d="M2 12l19-7-7 19-2-8-8-2z" />
//               </svg>
//             </span>
//           </div>
//           <span className="text-xs text-gray-400">South Africa</span>
//         </div>
//       </div>

//       {/* Bottom Footer */}
//       <div className="bg-gray-300 border-t mt-10 pt-6 text-sm text-gray-600 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto space-y-4 md:space-y-0">
//         {/* Left text */}
//         <div className="text-center md:text-left">
//           &copy; {new Date().getFullYear()} Zoez, Inc —
//           <span className="mx-1 hover:underline cursor-pointer">Privacy</span>—
//           <span className="mx-1 hover:underline cursor-pointer">Terms</span>—
//           <span className="mx-1 hover:underline cursor-pointer">Sitemap</span>
//         </div>

//         {/* Language & Currency */}
//         <div className="flex items-center gap-2">
//           <LanguageIcon fontSize="small" className="text-gray-600" />
//           <span className="underline text-blue-600 cursor-pointer">
//             English (US)
//           </span>
//           <AttachMoneyIcon fontSize="small" className="text-gray-600" />
//           <span className="underline text-blue-600 cursor-pointer">R</span>
//         </div>

//         {/* Social Icons */}
//         <div className="flex gap-3 text-gray-700 text-xl">
//           <FacebookIcon className="cursor-pointer hover:text-blue-600" />
//           <XIcon className="cursor-pointer hover:text-black" />
//           <InstagramIcon className="cursor-pointer hover:text-pink-500" />
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
