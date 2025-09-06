import { ThemeProvider } from "./context/ThemeContext";
import Home from "./pages/Home";
import ThemeSwitcher from "./components/ThemeSwitcher";
import "./App.css";    

function App() {
  return (
    <ThemeProvider>
      <ThemeSwitcher />
      <Home />
    </ThemeProvider>
  );
}

export default App;
