import ThemeButton from "./ThemeButton";
import LanguageSwitcher from "./LanguageSwitcher";

const Header = () => {
  return (
    <header style={{ padding: "20px", borderBottom: "1px solid #ccc" }}>
      <h2>React Context API Demo</h2>
      <ThemeButton />
      <LanguageSwitcher />
    </header>
  );
};

export default Header;

//📌 Consumes NO props → proof of Context usage