import "./App.css";
import HomePage from "./components/HomePage";
import { Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage.jsx";
import AboutMe from "./components/AboutMe.jsx";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/landing" element={<LandingPage />} />
      <Route path="/about" element={<AboutMe />} />
    </Routes>
  );
};

export default App;

// import { Routes, Route } from "react-router-dom";
// import LandingPage from "./components/LandingPage.jsx";
// import AboutMe from "./components/AboutMe.jsx";

// function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<LandingPage />} />
//       <Route path="/about" element={<AboutMe />} />
//     </Routes>
//   );
// }

// export default App;
