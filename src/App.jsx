import { useContext, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Login from "./components/Login.jsx";
import Profile from "./components/Profile.jsx";
import Footer from "./components/Footer.jsx";
import { ThemeContext } from "./contexts/ThemeContext.jsx";

export default function App() {
  const { theme } = useContext(ThemeContext);

  // apply body theme class for global CSS rules
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <div className="app-root">
      <Navbar />
      <main className="app-main">
        <div className="left-col">
          <Login />
        </div>
        <div className="right-col">
          <Profile />
        </div>
      </main>

      <Footer />
    </div>
  );
}
