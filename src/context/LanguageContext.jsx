import { createContext, useState } from "react";


export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState("EN");

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};


//📌 Provides: language, setLanguage





// ESLint = coding standards & rules checker

// It does NOT run your app.
// It only analyzes your code style and best practices.