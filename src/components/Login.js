import { useState } from "react";

function Login({ setUser, setPage }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false); 

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const valid = users.find(
      u => u.username === username && u.password === password
    );

    if (!valid) {
      alert("Invalid username or password");
      return;
    }

    localStorage.setItem("currentUser", username);
    setUser(username);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-box">
        <h3>Login</h3>

        <input
          placeholder="Username"
          onChange={e => setUsername(e.target.value)}
        />

        {/* PASSWORD FIELD */}
        <div className="password-box">
          <input
            type={show ? "text" : "password"}
            placeholder="Password"
            onChange={e => setPassword(e.target.value)}
          />
          <span onClick={() => setShow(!show)}>
            {show ? "Hide" : "Show"}
          </span>
        </div>

        <button onClick={handleLogin}>Login</button>

        <p className="link" onClick={() => setPage("signup")}>
          Create account
        </p>
      </div>
    </div>
  );
}

export default Login;