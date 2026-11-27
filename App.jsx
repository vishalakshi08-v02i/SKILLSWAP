
import React, { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import Explore from "./components/Explore";
import Myskills from "./components/MySkills";
import Requests from "./components/Requests";
import Profile from "./components/Profile";

// Initial user information

const initialUsers = [
  {
    id: 1,
    name: "Vishalakshi",
    role: "Frontend Developer",
    location: "Vijayawada",
    bio: "I enjoy building websites using React and learning new technologies.",
    skills: [
      { name: "React", category: "Programming", level: "Intermediate" },
      { name: "HTML", category: "Programming", level: "Advanced" },
      { name: "CSS", category: "Design", level: "Intermediate" }
    ],
    wants: ["Python", "UI/UX Design"]
  },
  {
    id: 2,
    name: "Chen Zheyuan",
    role: "Python Developer",
    location: "Hyderabad",
    bio: "Python developer interested in web development and automation.",
    skills: [
      { name: "Python", category: "Programming", level: "Advanced" },
      { name: "Django", category: "Programming", level: "Intermediate" }
    ],
    wants: ["React", "JavaScript"]
  },
  {
    id: 3,
    name: "Wu Lei",
    role: "UI Designer",
    location: "Bangalore",
    bio: "Creative designer who loves making beautiful user interfaces.",
    skills: [
      { name: "UI/UX Design", category: "Design", level: "Advanced" },
      { name: "Figma", category: "Design", level: "Advanced" }
    ],
    wants: ["HTML", "CSS"]
  },
  {
    id: 4,
    name: "Luo Yunxi",
    role: "Data Analyst",
    location: "Chennai",
    bio: "I work with data and enjoy sharing my knowledge.",
    skills: [
      { name: "SQL", category: "Programming", level: "Advanced" },
      { name: "Excel", category: "Business", level: "Intermediate" }
    ],
    wants: ["Python", "Power BI"]
  },
  {
    id: 5,
    name: "Chen Xingxu",
    role: "Digital Marketer",
    location: "Vijayawada",
    bio: "Digital marketing enthusiast and content creator.",
    skills: [
      { name: "Digital Marketing", category: "Business", level: "Advanced" },
      { name: "Content Writing", category: "Creative", level: "Intermediate" }
    ],
    wants: ["Graphic Design", "React"]
  },
  {
    id: 6,
    name: "Lin Yi",
    role: "Graphic Designer",
    location: "Hyderabad",
    bio: "I love creating posters, logos and creative designs.",
    skills: [
      { name: "Graphic Design", category: "Design", level: "Advanced" },
      { name: "Canva", category: "Design", level: "Advanced" }
    ],
    wants: ["Python", "Excel"]
  }
];

function App() {

  // Store user information

  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem("skillswap_users");
      return saved ? JSON.parse(saved) : initialUsers;
    } catch {
      return initialUsers;
    }
  });

  // Store exchange requests

  const [requests, setRequests] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("skillswap_requests") || "[]"
      );
    } catch {
      return [];
    }
  });

  // Navigation state

  const [activeTab, setActiveTab] = useState("Dashboard");

  // Search and category states

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Categories");

  // New skill states

  const [newSkill, setNewSkill] = useState("");
  const [newCategory, setNewCategory] = useState("Programming");
  const [newLevel, setNewLevel] = useState("Beginner");

  // Profile state

  const [profile, setProfile] = useState({
    name: "Vishalakshi",
    role: "Frontend Developer",
    location: "Vijayawada",
    bio: "I enjoy building websites using React and learning new technologies."
  });

  // Get current user

  const currentUser = users.find(user => user.id === 1);

  // Save users in Local Storage

  useEffect(() => {
    localStorage.setItem(
      "skillswap_users",
      JSON.stringify(users)
    );
  }, [users]);

  // Save requests in Local Storage

  useEffect(() => {
    localStorage.setItem(
      "skillswap_requests",
      JSON.stringify(requests)
    );
  }, [requests]);

  // Update current user

  const updateCurrentUser = (updatedData) => {
    setUsers(prev =>
      prev.map(user =>
        user.id === 1
          ? { ...user, ...updatedData }
          : user
      )
    );
  };

  // Add new skill

  const addSkill = () => {
    if (!newSkill.trim()) {
      alert("Please enter a skill name!");
      return;
    }

    const exists = currentUser.skills.some(
      skill =>
        skill.name.toLowerCase() ===
        newSkill.trim().toLowerCase()
    );

    if (exists) {
      alert("This skill already exists!");
      return;
    }

    const updatedSkills = [
      ...currentUser.skills,
      {
        name: newSkill.trim(),
        category: newCategory,
        level: newLevel
      }
    ];

    updateCurrentUser({
      skills: updatedSkills
    });

    setNewSkill("");

    alert("Skill added successfully!");
  };

  // Delete a skill

  const deleteSkill = (skillName) => {
    const updatedSkills = currentUser.skills.filter(
      skill => skill.name !== skillName
    );

    updateCurrentUser({
      skills: updatedSkills
    });
  };

  // Send exchange request

  const sendRequest = (user) => {
    const alreadySent = requests.some(
      request =>
        request.to === user.id &&
        request.from === 1
    );

    if (alreadySent) {
      alert("You have already sent a request!");
      return;
    }

    const newRequest = {
      id: Date.now(),
      from: 1,
      to: user.id,
      fromName: currentUser.name,
      toName: user.name,
      skillOffered: currentUser.skills[0]?.name || "My skills",
      skillWanted: user.skills[0]?.name || "Their skills",
      status: "Pending"
    };

    setRequests(prev => [
      ...prev,
      newRequest
    ]);

    alert("Exchange request sent successfully!");
  };

  // Cancel exchange request

  const cancelRequest = (requestId) => {
    setRequests(prev =>
      prev.filter(
        request => request.id !== requestId
      )
    );
  };

  // Save profile

  const updateProfile = () => {
    if (!profile.name.trim()) {
      alert("Please enter your name!");
      return;
    }

    updateCurrentUser(profile);

    alert("Profile updated successfully!");
  };

  // Separate sent and received requests

  const outgoingRequests = requests.filter(
    request => request.from === 1
  );

  const incomingRequests = requests.filter(
    request => request.to === 1
  );

  // Display selected page

  const renderPage = () => {

    if (activeTab === "Dashboard") {
      return (
        <Dashboard
          currentUser={currentUser}
          users={users}
          outgoingRequests={outgoingRequests}
          onRequest={sendRequest}
          onExplore={() => setActiveTab("Explore")}
        />
      );
    }

    if (activeTab === "Explore") {
      return (
        <Explore
          users={users}
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          onRequest={sendRequest}
          outgoingRequests={outgoingRequests}
        />
      );
    }

    if (activeTab === "My Skills") {
      return (
        <Myskills
          currentUser={currentUser}
          newSkill={newSkill}
          setNewSkill={setNewSkill}
          newCategory={newCategory}
          setNewCategory={setNewCategory}
          newLevel={newLevel}
          setNewLevel={setNewLevel}
          onAddSkill={addSkill}
          onDeleteSkill={deleteSkill}
        />
      );
    }

    if (activeTab === "Requests") {
      return (
        <Requests
          outgoingRequests={outgoingRequests}
          incomingRequests={incomingRequests}
          onCancel={cancelRequest}
        />
      );
    }

    if (activeTab === "Profile") {
      return (
        <Profile
          currentUser={currentUser}
          profile={profile}
          setProfile={setProfile}
          onSave={updateProfile}
        />
      );
    }

    return <h2>Page Not Found</h2>;
  };

  // Main application layout

  return (
    <div className="app">

      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={currentUser}
        requestCount={outgoingRequests.length}
      />

      <main className="main-content">

        <header className="topbar">
          <span className="top-label">
            SKILLSWAP COMMUNITY
          </span>

          <div className="top-profile">
            <span>🔔</span>

            <div className="avatar">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        <section className="content">
          {renderPage()}
        </section>

      </main>

    </div>
  );
}

export default App;
