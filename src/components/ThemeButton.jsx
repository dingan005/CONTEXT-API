import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const ThemeButton = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme} style={{ marginRight: "10px" }}>
      Theme: {theme}
    </button>
  );
};

export default ThemeButton;

// /📌 useContext replaces prop drilling