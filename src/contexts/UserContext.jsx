import { createContext, useState, useEffect } from "react";

export const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("week5_user");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch example user if no saved user
  useEffect(() => {
    if (!user) {
      setLoading(true);
      fetch("https://jsonplaceholder.typicode.com/users/1")
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch");
          return res.json();
        })
        .then((data) => {
          const mapped = {
            id: data.id,
            name: data.name,
            email: data.email,
            company: data.company?.name ?? "",
            city: data.address?.city ?? "",
          };
          setUser(mapped);
        })
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // persist to localStorage
  useEffect(() => {
    try {
      if (user) localStorage.setItem("week5_user", JSON.stringify(user));
      else localStorage.removeItem("week5_user");
    } catch {}
  }, [user]);

  function updateName(newName) {
    setUser((prev) => (prev ? { ...prev, name: newName } : prev));
  }

  function login(payload) {
    setUser(payload);
  }

  function logout() {
    setUser(null);
  }

  return (
    <UserContext.Provider value={{ user, loading, error, updateName, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}
