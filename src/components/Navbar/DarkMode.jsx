import React, { useEffect, useState } from "react";
import { FiSun, FiMoon } from "react-icons/fi";

const DarkMode = () => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    // Force light mode globally
    const element = document.documentElement;
    element.classList.remove("dark");
    element.setAttribute("data-theme", "light");
    element.style.colorScheme = "light";
    localStorage.setItem("theme", "light");
  }, []);

  useEffect(() => {
    const element = document.documentElement;
    if (theme === "dark") {
      element.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      element.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
    element.setAttribute("data-theme", theme);
    element.style.colorScheme = theme;
  }, [theme]);

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={toggleTheme}
      className="flex items-center gap-2 px-3 py-2 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:shadow-sm cursor-pointer select-none"
    >
      {theme === "light" ? (
        <>
          <FiSun className="text-yellow-500" />
          <span className="hidden sm:block text-sm">Light</span>
        </>
      ) : (
        <>
          <FiMoon className="text-blue-400" />
          <span className="hidden sm:block text-sm">Dark</span>
        </>
      )}
    </button>
  );
};

export default DarkMode;
