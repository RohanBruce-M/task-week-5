import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";
import { ThemeContext } from "../contexts/ThemeContext";

export default function Navbar() {
  const { user, logout } = useContext(UserContext);
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className="navbar">
      <div className="navbar-left">
        <h1 className="brand">Week5 • useContext</h1>
        <p className="subtitle">Solving props drilling — clean dashboard</p>
      </div>

      <div className="navbar-right">
        <button className="btn-outline" onClick={toggleTheme}>
          {theme === "light" ? "Dark" : "Light"} Mode
        </button>

        <div className="user-block">
          {user ? (
            <>
              <div className="user-info">
                <div className="avatar">{user.name ? user.name[0] : "U"}</div>
                <div className="user-meta">
                  <div className="user-name">{user.name}</div>
                  <div className="user-email">{user.email}</div>
                </div>
              </div>
              <button className="btn-danger" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <div className="guest">Guest</div>
          )}
        </div>
      </div>
    </header>
  );
}
