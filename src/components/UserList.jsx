import React from 'react'
import { useState, useEffect } from 'react';


function UserList() {
  let [users, setUsers] = useState([]);
  let [error, setError] = useState(null);

useEffect(() => {
  async function getUsers() {
    try {

      const response = await fetch('https://user-management-app1-backend-1.onrender.com/api/users/readAll');

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch users");
      }

      setUsers(data);

    } catch (error) {
      setError(error.message);
    }
  }

  getUsers();
}, []);

return (
  <div className="min-h-screen bg-gray-100 p-8">
    <h2 className="text-3xl font-bold text-indigo-600 mb-6 text-center">
      User List
    </h2>

    {error && <p className="text-red-500 text-center mb-4">{error}</p>}

    {users.length > 0 ? (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map(user => (
          <div key={user._id} className="bg-white shadow-lg rounded-2xl p-5 hover:shadow-xl transition">
            <h3 className="text-lg font-semibold text-indigo-700">{user.name}</h3>
            <p className="text-gray-600">{user.email}</p>
          </div>
        ))}
      </div>
    ) : (
      <p className="text-center text-gray-500">No users available.</p>
    )}
  </div>
);
}

export default UserList