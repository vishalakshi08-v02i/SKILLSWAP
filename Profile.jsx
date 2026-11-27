
function Profile({
  currentUser,
  profile,
  setProfile,
  onSave
}) {
  return (
    <>
      <div className="page-heading">
        <h1>My Profile</h1>
        <p>Update your personal information.</p>
      </div>

      <div className="profile-card">

        <div className="avatar large">
          {currentUser.name.charAt(0).toUpperCase()}
        </div>

        <h2>{currentUser.name}</h2>
        <p>{currentUser.role}</p>
        <p>📍 {currentUser.location}</p>

        <div className="profile-form">

          <label>Full Name</label>

          <input
            type="text"
            value={profile.name}
            onChange={e =>
              setProfile({
                ...profile,
                name: e.target.value
              })
            }
          />

          <label>Profession</label>

          <input
            type="text"
            value={profile.role}
            onChange={e =>
              setProfile({
                ...profile,
                role: e.target.value
              })
            }
          />

          <label>Location</label>

          <input
            type="text"
            value={profile.location}
            onChange={e =>
              setProfile({
                ...profile,
                location: e.target.value
              })
            }
          />

          <label>About Me</label>

          <textarea
            value={profile.bio}
            onChange={e =>
              setProfile({
                ...profile,
                bio: e.target.value
              })
            }
          />

          <button
            className="primary-btn"
            onClick={onSave}
          >
            Save Profile
          </button>

        </div>
      </div>
    </>
  );
}

export default Profile;
