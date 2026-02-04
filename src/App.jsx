import { useContext, useEffect } from "react";
import Header from "./components/Header";
import { ThemeContext } from "./context/ThemeContext";
import { LanguageContext } from "./context/LanguageContext";

const App = () => {
  const { theme } = useContext(ThemeContext);
  const { language } = useContext(LanguageContext);

  // 🔥 Apply theme to BODY
  useEffect(() => {
    // Dynamically change body styles based on theme
    document.body.style.background =
      theme === "light" ? "#ffffff" : "#222222";
// 🔥 Apply theme to BODY
    document.body.style.color =
      theme === "light" ? "#000000" : "#ffffff";

    document.body.style.margin = "0";
  }, [theme]);

  return (
    <>
      <Header />
      <p style={{ padding: "20px" }}>
        Selected Language: {language}
      </p>
    </>
  );
};

export default App;
