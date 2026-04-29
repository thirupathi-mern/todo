import { useState } from "react";

function Signup({ setPage }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false); 

  const handleSignup = () => {
    if (!username || !password) return alert("Fill all fields");

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find(u => u.username === username);
    if (exists) return alert("User already exists");

    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Account created");
    setPage("login");
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-box">
        <h3>Signup</h3>

        <input
          placeholder="Username"
          onChange={e => setUsername(e.target.value)}
        />

        {/* PASSWORD */}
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

        <button onClick={handleSignup}>Signup</button>

        <p className="link" onClick={() => setPage("login")}>
          Already have account?
        </p>
      </div>
    </div>
  );
}

export default Signup;