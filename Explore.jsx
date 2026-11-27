
import UserCard from "./UserCard";

function Explore({
  users,
  search,
  setSearch,
  category,
  setCategory,
  onRequest,
  outgoingRequests
}) {
  const categories = [
    "All Categories",
    "Programming",
    "Design",
    "Business",
    "Creative",
    "Other"
  ];

  const filteredUsers = users
    .filter(user => user.id !== 1)
    .filter(user => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.skills.some(skill =>
          skill.name.toLowerCase().includes(search.toLowerCase())
        );

      const matchesCategory =
        category === "All Categories" ||
        user.skills.some(
          skill => skill.category === category
        );

      return matchesSearch && matchesCategory;
    });

  return (
    <>
      <div className="page-heading">
        <h1>Explore Skills</h1>
        <p>
          Find people who can teach you something new.
        </p>
      </div>

      <div className="search-area">

        <input
          type="text"
          placeholder="🔍 Search by name or skill..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          {categories.map(item => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

      </div>

      <div className="user-grid">

        {filteredUsers.length > 0 ? (
          filteredUsers.map(user => (
            <UserCard
              key={user.id}
              user={user}
              onRequest={() => onRequest(user)}
              requested={outgoingRequests.some(
                request => request.to === user.id
              )}
            />
          ))
        ) : (
          <div className="empty-state">
            <span>🔎</span>
            <h3>No Users Found</h3>
            <p>
              Try another name, skill or category.
            </p>
          </div>
        )}

      </div>
    </>
  );
}

export default Explore;
