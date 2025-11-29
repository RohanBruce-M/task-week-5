import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";
import { ThemeContext } from "../contexts/ThemeContext";
import UserCard from "./UserCard.jsx";

export default function Profile() {
  const { user, updateName } = useContext(UserContext);
  const { theme } = useContext(ThemeContext);

  return (
    <section className={`card card-dashboard ${theme}`}>
      <div className="card-header">
        <h3>Profile</h3>
        <p className="muted">View and update your profile</p>
      </div>

      <div className="card-body">
        <UserCard />

        <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
          <button
            className="btn-primary"
            onClick={() => {
              if (!user) return alert("No user to update");
              updateName(user.name + " •");
            }}
          >
            Append • to name
          </button>

          <button
            className="btn-ghost"
            onClick={() => {
              if (!user) return alert("No user to update");
              updateName(user.name.replace(/ •+$/, ""));
            }}
          >
            Remove marker
          </button>
        </div>
      </div>
    </section>
  );
}
