import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";
import { ThemeContext } from "../contexts/ThemeContext";

export default function Footer() {
  const { user } = useContext(UserContext);
  const { theme } = useContext(ThemeContext);

  return (
    <footer className={`footer ${theme}`}>
      <div className="footer-inner">
        <div>
          <strong>useContext demo</strong>
          <div className="muted">Props drilling solved • Vite + React</div>
        </div>

        <div style={{ textAlign: "right" }}>
          <div className="muted">User</div>
          <div>{user ? user.email : "Not signed in"}</div>
        </div>
      </div>
    </footer>
  );
}
