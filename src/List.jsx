import React, { useEffect, useState } from "react";

function Apps() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [editId, setEditId] = useState(null);

  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const showMessage = (text) => {
    setMessage(text);

    setTimeout(() => {
      setMessage("");
    }, 3000);
  };

  const handleSubmit = () => {
    if (!name || !email || !website) {
      showMessage("Please Fill All Fields");
      return;
    }

    if (editId) {
      setUsers(
        users.map((user) =>
          user.id === editId
            ? {
                ...user,
                name,
                email,
                website,
              }
            : user
        )
      );

      showMessage("User Updated Successfully");
      setEditId(null);
    } else {
      const newUser = {
        id: Date.now(),
        name,
        email,
        website,
      };

      setUsers([...users, newUser]);

      showMessage("User Added Successfully");
    }

    setName("");
    setEmail("");
    setWebsite("");
  };

  const handleDelete = (id) => {
    setUsers(users.filter((user) => user.id !== id));

    showMessage("User Deleted Successfully");
  };

  const handleEdit = (user) => {
    setName(user.name);
    setEmail(user.email);
    setWebsite(user.website);
    setEditId(user.id);

    showMessage("Editing User");
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* Notification */}
      {message && (
        <div
          style={{
            position: "fixed",
            top: "20px",
            right: "20px",
            background: "#222",
            color: "#fff",
            padding: "12px 20px",
            borderRadius: "8px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            zIndex: 1000,
          }}
        >
          {message}
        </div>
      )}

      <h1>User Management System</h1>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
          }}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
          }}
        />

        <input
          type="text"
          placeholder="Enter Website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
          }}
        />

        <button
          onClick={handleSubmit}
          style={{
            padding: "10px 20px",
            cursor: "pointer",
          }}
        >
          {editId ? "Update User" : "Add User"}
        </button>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
        }}
        border="1"
      >
        <thead>
          <tr>
            <th style={{ padding: "10px" }}>Name</th>
            <th style={{ padding: "10px" }}>Email</th>
            <th style={{ padding: "10px" }}>Website</th>
            <th style={{ padding: "10px" }}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td style={{ padding: "10px" }}>{user.name}</td>
              <td style={{ padding: "10px" }}>{user.email}</td>
              <td style={{ padding: "10px" }}>{user.website}</td>

              <td style={{ padding: "10px" }}>
                <button
                  onClick={() => handleEdit(user)}
                  style={{
                    marginRight: "10px",
                    padding: "8px 15px",
                    cursor: "pointer",
                  }}
                >
                  Update
                </button>

                <button
                  onClick={() => handleDelete(user.id)}
                  style={{
                    padding: "8px 15px",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Apps;