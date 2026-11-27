
function UserCard({ user, onRequest, requested }) {
  return (
    <div className="user-card">

      <div className="user-card-top">
        <div className="avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <h3>{user.name}</h3>
          <p>{user.role}</p>
          <small>📍 {user.location}</small>
        </div>
      </div>

      <p className="user-bio">{user.bio}</p>

      <div className="card-section">
        <strong>🎯 Skills I Can Teach</strong>

        <div className="tags">
          {user.skills.map((skill, index) => (
            <span key={index}>
              {skill.name}
            </span>
          ))}
        </div>
      </div>

      <div className="card-section">
        <strong>📚 Skills I Want to Learn</strong>

        <div className="tags wants">
          {user.wants.map((skill, index) => (
            <span key={index}>
              {skill}
            </span>
          ))}
        </div>
      </div>

      <button
        className={`request-btn ${requested ? "sent" : ""}`}
        onClick={onRequest}
        disabled={requested}
      >
        {requested
          ? "✓ Request Sent"
          : "⇄ Send Exchange Request"}
      </button>

    </div>
  );
}

export default UserCard;
