import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const [theme, setTheme] = useState("light");
  if (document.documentElement.classList.contains("dark")) {
    document.documentElement.classList.remove("dark");
  } else {
    document.documentElement.classList.add("dark");
  }
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      className="btn tooltip tooltip-bottom     mr-5"
      data-tip="Toggle Theme"
    >
      {theme === "dark" ? (
        <div className="flex items-center gap-2">
          {" "}
          <Sun size={20} />
        </div>
      ) : (
        <div className="flex items-center gap-2">
          {" "}
          <Moon size={20} />
        </div>
      )}{" "}
    </button>
  );
};

export default ThemeToggle;
