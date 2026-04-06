// components/Header.jsx
import React, { useState } from "react";

const categories = ["All", "Technology", "Sports", "Business", "Health"];

const Header = ({ category, setCategory, language, setLanguage }) => {
  const [darkMode, setDarkMode] = useState(false);
  const [showLang, setShowLang] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <header className="bg-white  shadow-md px-6 py-4 flex flex-col gap-4">
      {/* Top Row */}
      <div className="flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">NewsApp</h1>

        {/* Search */}
        <input
          type="text"
          placeholder="Search news..."
          className="border rounded-full px-4 py-2 w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          {/* Language Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowLang(!showLang)}
              className="text-xl hover:scale-110 transition"
            >
              🌐
            </button>

            {showLang && (
              <div className="absolute right-0 mt-2 bg-white shadow-lg rounded-md p-2 w-32">
                <p
                  onClick={() => {
                    setLanguage("en");
                    setShowLang(false);
                  }}
                  className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 p-1 rounded"
                >
                  English
                </p>

                <p
                  onClick={() => {
                    setLanguage("hi");
                    setShowLang(false);
                  }}
                  className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 p-1 rounded"
                >
                  Hindi
                </p>
              </div>
            )}
          </div>

          {/* Dark Mode */}
          <button
            onClick={toggleDarkMode}
            className="text-xl hover:scale-110 transition"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              if (cat === "All") {
                setCategory("general");
              } else {
                setCategory(cat.toLowerCase());
              }
            }}
            className={`px-4 py-1 rounded-full text-sm font-medium whitespace-nowrap transition
              ${
                category === (cat === "All" ? "general" : cat.toLowerCase())
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200  hover:bg-gray-300 dark:hover:bg-gray-600"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </header>
  );
};

export default Header;
