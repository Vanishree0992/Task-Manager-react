import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const ThemeSwitcher = () => {
  const { toggleTheme } = useContext(ThemeContext);
  return <button className="theme-switcher" onClick={toggleTheme}>Toggle Theme</button>;
};

export default ThemeSwitcher;
