import { useState, useEffect } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Todo from "./components/Todo";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  const [user, setUser] = useState("");
  const [page, setPage] = useState("login");

  useEffect(() => {
    const saved = localStorage.getItem("currentUser");
    if (saved) setUser(saved);
  }, []);

  const logout = () => {
    localStorage.removeItem("currentUser");
    setUser("");
  };

  if (user) {
    return (
      <>
        <Navbar user={user} logout={logout} />
        <Todo user={user} />
      </>
    );
  }

  return page === "login"
    ? <Login setUser={setUser} setPage={setPage} />
    : <Signup setPage={setPage} />;
}

export default App;