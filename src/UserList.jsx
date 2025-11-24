import React, { useState, useEffect } from "react";
import axios from "axios";

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.error("Error fetching data: ", error);
      });
  }, []); 

  const containerStyle = {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: "20px 40px",
    backgroundColor: "#f0f2f5",
  };

  const headerStyle = {
    color: "#333",
    borderBottom: "2px solid #ccc",
    paddingBottom: "10px",
  };

  const listContainerStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
  };

  const userCardStyle = {
    background: "#fff",
    border: "1px solid #e1e1e1",
    borderRadius: "8px",
    padding: "16px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.2s",
    flex: "1 1 300px", // Allows cards to grow/shrink with a base width
    maxWidth: "350px", // Prevents cards from becoming too wide
    boxSizing: "border-box",
  };

  return (
    <div style={containerStyle}>
      <h1 style={headerStyle}>List of Users</h1>
      <div style={listContainerStyle}>
        {/* Map listOfUser to display list of users on the screen */}
        {listOfUser.map((user) => (
          <div
            key={user.id}
            style={userCardStyle}
            onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <h2>{user.name}</h2>
            <p>Email: {user.email}</p>
            <p>Username: {user.username}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;