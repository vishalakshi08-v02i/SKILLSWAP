
function Myskills({
  currentUser,
  newSkill,
  setNewSkill,
  newCategory,
  setNewCategory,
  newLevel,
  setNewLevel,
  onAddSkill,
  onDeleteSkill
}) {
  const categories = [
    "Programming",
    "Design",
    "Business",
    "Creative",
    "Other"
  ];

  return (
    <>
      <div className="page-heading">
        <h1>My Skills</h1>
        <p>
          Manage the skills you can share with others.
        </p>
      </div>

      <div className="form-card">
        <h2>➕ Add a New Skill</h2>

        <input
          type="text"
          placeholder="Enter skill name"
          value={newSkill}
          onChange={e => setNewSkill(e.target.value)}
        />

        <div className="form-row">

          <select
            value={newCategory}
            onChange={e => setNewCategory(e.target.value)}
          >
            {categories.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={newLevel}
            onChange={e => setNewLevel(e.target.value)}
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

        </div>

        <button
          className="primary-btn"
          onClick={onAddSkill}
        >
          Add Skill
        </button>
      </div>

      <h2 className="sub-heading">
        Your Skills ({currentUser.skills.length})
      </h2>

      <div className="skill-list">

        {currentUser.skills.map((skill, index) => (
          <div className="skill-item" key={index}>

            <div>
              <h3>{skill.name}</h3>
              <p>
                {skill.category} · {skill.level}
              </p>
            </div>

            <button
              className="delete-btn"
              onClick={() => onDeleteSkill(skill.name)}
            >
              🗑 Delete
            </button>

          </div>
        ))}

      </div>
    </>
  );
}

export default Myskills;
