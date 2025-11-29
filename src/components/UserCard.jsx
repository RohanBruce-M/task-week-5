import { useContext } from "react";
import { UserContext } from "../contexts/UserContext";
import { ThemeContext } from "../contexts/ThemeContext";

export default function UserCard() {
  const { user, loading, error } = useContext(UserContext);
  const { theme } = useContext(ThemeContext);

  if (loading)
    return (
      <div className={`card card-dashboard ${theme}`}>
        <div className="card-body">Loading user...</div>
      </div>
    );

  if (error)
    return (
      <div className={`card card-dashboard ${theme}`}>
        <div className="card-body">Error: {error}</div>
      </div>
    );

  if (!user)
    return (
      <div className={`card card-dashboard ${theme}`}>
        <div className="card-body">No user data. Please login to continue.</div>
      </div>
    );

  return (
    <div className={`card card-dashboard ${theme}`}>
      <div className="card-header">
        <h4>Profile Card</h4>
      </div>
      <div className="card-body">
        <div className="profile-compact">
          <div className="avatar-lg">{user.name ? user.name[0] : "U"}</div>
          <div>
            <div className="name-lg">{user.name}</div>
            <div className="muted">{user.email}</div>
          </div>
        </div>

        <div className="meta-grid" style={{ marginTop: 12 }}>
          <div>
            <div className="muted">Company</div>
            <div>{user.company || "-"}</div>
          </div>
          <div>
            <div className="muted">City</div>
            <div>{user.city || "-"}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
