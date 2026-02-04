import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

const LanguageSwitcher = () => {
  const { language, setLanguage } = useContext(LanguageContext);

  return (
    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value)}
    >
      <option value="EN">English</option>
      <option value="HI">Hindi</option>
      <option value="FR">French</option>
    </select>
  );
};

export default LanguageSwitcher;
