import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./App.css";

function Users() {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    try {
      const response = await fetch("http://localhost:5000/users");
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      alert("Failed to load users");
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const deleteUser = async (index) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this user?");

    if (!confirmDelete) return;

    try {
      const response = await fetch(`http://localhost:5000/users/${index}`, {
        method: "DELETE",
      });

      const data = await response.json();
      alert(data.message);

      loadUsers();
    } catch (error) {
      alert("Delete failed");
    }
  };

  return (
    <div className="container">
      <h1>Registered Users</h1>

      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        users.map((user, index) => (
          <div key={index} className="user-card">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>

            <button onClick={() => deleteUser(index)}>
              Delete
            </button>

            <hr />
          </div>
        ))
      )}

      <br />

      <Link to="/">
        Back to Registration
      </Link>
    </div>
  );
}

export default Users;