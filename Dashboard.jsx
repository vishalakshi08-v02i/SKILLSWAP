
import UserCard from "./UserCard";

function Dashboard({
  currentUser,
  users,
  outgoingRequests,
  onRequest,
  onExplore
}) {
  const totalSkills = users.reduce(
    (total, user) => total + user.skills.length,
    0
  );

  const pendingRequests = outgoingRequests.filter(
    request => request.status === "Pending"
  ).length;

  const suggestedUsers = users
    .filter(user => user.id !== 1)
    .slice(0, 3);

  return (
    <>
      <div className="welcome">
        <div>
          <h1>Welcome back, {currentUser.name}!</h1>
          <p>
            Discover new skills and connect with talented people.
          </p>
        </div>

        <span className="welcome-icon">🚀</span>
      </div>

      <div className="stats">

        <div className="stat-card">
          <span>👥</span>
          <div>
            <h2>{users.length}</h2>
            <p>Total Members</p>
          </div>
        </div>

        <div className="stat-card">
          <span>💡</span>
          <div>
            <h2>{totalSkills}</h2>
            <p>Skills Available</p>
          </div>
        </div>

        <div className="stat-card">
          <span>📨</span>
          <div>
            <h2>{outgoingRequests.length}</h2>
            <p>Requests Sent</p>
          </div>
        </div>

        <div className="stat-card">
          <span>⏳</span>
          <div>
            <h2>{pendingRequests}</h2>
            <p>Pending Requests</p>
          </div>
        </div>

      </div>

      <div className="section-heading">
        <div>
          <h2>People You Can Learn From</h2>
          <p>Explore available skills from our community.</p>
        </div>

        <button onClick={onExplore}>
          Explore All →
        </button>
      </div>

      <div className="user-grid">
        {suggestedUsers.map(user => (
          <UserCard
            key={user.id}
            user={user}
            onRequest={() => onRequest(user)}
            requested={outgoingRequests.some(
              request => request.to === user.id
            )}
          />
        ))}
      </div>
    </>
  );
}

export default Dashboard;
