
function Navbar({ activeTab, setActiveTab, currentUser, requestCount }) {
  const menuItems = [
    ["Dashboard", "🏠"],
    ["Explore", "🔍"],
    ["My Skills", "💡"],
    ["Requests", "📨"],
    ["Profile", "👤"]
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <span>🔄</span>
        <h2>SkillSwap</h2>
      </div>

      <p className="menu-label">MENU</p>

      {menuItems.map(([tab, icon]) => (
        <button
          key={tab}
          className={`nav-item ${activeTab === tab ? "active" : ""}`}
          onClick={() => setActiveTab(tab)}
        >
          <span>{icon}</span>
          {tab}

          {tab === "Requests" && requestCount > 0 && (
            <small>{requestCount}</small>
          )}
        </button>
      ))}

      <div className="sidebar-bottom">
        <div className="mini-profile">
          <div className="avatar">
            {currentUser.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <strong>{currentUser.name}</strong>
            <p>Member</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Navbar;
