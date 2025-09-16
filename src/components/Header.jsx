import React from "react";

const Header = () => {
  return (
    <header className="bg-white shadow-md py-4">
      <nav>
        <ul className="flex justify-center gap-8 list-none p-0 m-0">
          <li>
            <a
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              href="#introduction"
            >
              Introduction
            </a>
          </li>
          <li>
            <a
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              href="#aboutme"
            >
              About Me
            </a>
          </li>
          <li>
            <a
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              href="#education"
            >
              Education
            </a>
          </li>
          <li>
            <a
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              href="#services"
            >
              Services
            </a>
          </li>
          <li>
            <a
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              href="#projects"
            >
              Projects
            </a>
          </li>
          <li>
            <a
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
              href="#contacts"
            >
              Contacts
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
