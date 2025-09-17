import "./App.css";
import axios from "axios";
import { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userData, setUserData] = useState({
    id: null,
    name: "",
    age: "",
    city: ""
  });
  const [filterUser, setFilterUsers] = useState([]);

  // Fetch all users
  const getAllUsers = async () => {
    try {
      const res = await axios.get("http://localhost:8000/users");
      setUsers(res.data);
      setFilterUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setUserData({ id: null, name: "", age: "", city: "" }); // reset
    getAllUsers();
  };

  // Search function
  const handleSearchChange = (e) => {
    const searchText = e.target.value.toLowerCase();
    const filteredUsers = users.filter(
      (user) =>
        user.name.toLowerCase().includes(searchText) ||
        user.city.toLowerCase().includes(searchText)
    );
    setFilterUsers(filteredUsers);
  };

  // Delete user
  const handleDelete = async (id) => {
    const isConfirmed = window.confirm("Are you sure you want to delete?");
    if (isConfirmed) {
      try {
        const res = await axios.delete(`http://localhost:8000/users/${id}`);
        setUsers(res.data);
        setFilterUsers(res.data);
      } catch (err) {
        console.error("Error deleting user:", err);
      }
    }
  };

  // Add record (open modal for new user)
  const handleAddRecord = () => {
    setUserData({ id: null, name: "", age: "", city: "" });
    setIsModalOpen(true);
  };

  // Handle form data change
  const handleData = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  // Submit form (add or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (userData.id) {
        // update
        await axios.patch(`http://localhost:8000/users/${userData.id}`, userData);
      } else {
        // add new
        await axios.post("http://localhost:8000/users", userData);
      }
      closeModal(); // close modal & refresh list
    } catch (err) {
      console.error("Error saving user:", err);
    }
  };

  // Update (open modal with user data)
  const handleUpdate = (user) => {
    setUserData(user);
    setIsModalOpen(true);
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  return (
    <div className="container">
      <h3>CRUD Application with React and Node.js</h3>
      <div className="input-search">
        <input
          type="search"
          placeholder="Search text here"
          onChange={handleSearchChange}
        />
        <button className="btn green" onClick={handleAddRecord}>
          Add Record
        </button>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th>Serial No</th>
            <th>Name</th>
            <th>Age</th>
            <th>City</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {filterUser &&
            filterUser.map((user, index) => (
              <tr key={user.id}>
                <td>{index + 1}</td>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.city}</td>
                <td>
                  <button className="btn green" onClick={() => handleUpdate(user)}>
                    Edit
                  </button>
                </td>
                <td>
                  <button
                    className="btn red"
                    onClick={() => handleDelete(user.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>

      {isModalOpen && (
        <div className="modal">
          <div className="modal-container">
            <span className="close" onClick={closeModal}>
              &times;
            </span>
            <h2>{userData.id ? "Update User" : "Add User"}</h2>
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={userData.name}
                  onChange={handleData}
                  required
                />
              </div>
              <div className="input-group">
                <label htmlFor="age">Age</label>
                <input
                  type="number"
                  name="age"
                  id="age"
                  value={userData.age}
                  onChange={handleData}
                  required
                />
              </div>
              <div className="input-group">
                <label htmlFor="city">City</label>
                <input
                  type="text"
                  name="city"
                  id="city"
                  value={userData.city}
                  onChange={handleData}
                  required
                />
              </div>
              <button type="submit" className="btn green">
                {userData.id ? "Update User" : "Add User"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

