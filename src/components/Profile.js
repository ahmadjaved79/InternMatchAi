import React, { useState } from "react";

function Profile() {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState("Your Name");

  return (
    <div className="profile-card">
      <img
        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        alt="Profile Icon"
        className="profile-icon"
        onClick={() => setEditing(!editing)}
      />
      {editing ? (
        <div>
          <input value={name} onChange={(e) => setName(e.target.value)} />
          <button onClick={() => setEditing(false)}>Save</button>
        </div>
      ) : (
        <h3>{name}</h3>
      )}
    </div>
  );
}

export default Profile;
