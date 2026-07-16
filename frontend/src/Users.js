import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Users() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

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
    try {
      await fetch(`http://localhost:5000/users/${index}`, {
        method: "DELETE",
      });

      alert("User deleted successfully");
      loadUsers();
    } catch (error) {
      alert("Delete failed");
    }
  };

  const editUser = (index) => {
    navigate("/", {
      state: {
        user: users[index],
        index: index,
      },
    });
  };

  return (
    <div className="container">
      <h1>Registered Users</h1>

      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        users.map((user, index) => (
          <div key={index}>
            <p><b>Name:</b> {user.name}</p>
            <p><b>Email:</b> {user.email}</p>
            <p><b>Phone:</b> {user.phone}</p>

            <button onClick={() => editUser(index)}>
              Edit
            </button>

            {" "}

            <button onClick={() => deleteUser(index)}>
              Delete
            </button>

            <hr />
          </div>
        ))
      )}

      <Link to="/">Back to Registration</Link>
    </div>
  );
}

export default Users;