import { useContext, useState } from "react";
import { UserContext } from "../contexts/UserContext";
import { ThemeContext } from "../contexts/ThemeContext";

export default function Login() {
  const { user, login } = useContext(UserContext);
  const { theme } = useContext(ThemeContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      alert("Please provide name and email");
      return;
    }
    login({ name: name.trim(), email: email.trim() });
    setName("");
    setEmail("");
  }

  if (user) {
    return (
      <section className={`card card-dashboard ${theme}`}>
        <div className="card-header">
          <h3>Welcome back</h3>
          <p className="muted">You're already logged in</p>
        </div>
        <div className="card-body">
          <div className="profile-compact">
            <div className="avatar-lg">{user.name ? user.name[0] : "U"}</div>
            <div>
              <div className="name-lg">{user.name}</div>
              <div className="muted">{user.email}</div>
            </div>
          </div>
          <p className="muted" style={{ marginTop: 12 }}>
            Use the panel to the right to manage your profile.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className={`card card-dashboard ${theme}`}>
      <div className="card-header">
        <h3>Sign In</h3>
        <p className="muted">Enter your name and email to continue</p>
      </div>

      <form className="card-body" onSubmit={handleSubmit}>
        <label className="label">Name</label>
        <input
          className="input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Jane Doe"
        />

        <label className="label">Email</label>
        <input
          className="input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="jane@example.com"
        />

        <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
          <button type="submit" className="btn-primary">
            Sign In
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => {
              setName("Demo User");
              setEmail("demo@example.com");
            }}
          >
            Demo
          </button>
        </div>
      </form>
    </section>
  );
}
