function Navbar({ user, logout }) {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <h2 className="logo">Todo App</h2>

        <div className="nav-right">
          <span className="username">{user}</span>
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;