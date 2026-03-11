import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

function AddUser() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFormSubmit = async (userObj) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('https://user-management-app1-backend-1.onrender.com/api/users/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userObj)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      navigate("/users");

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

 return (
  <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-pink-500 via-purple-500 to-indigo-500 p-6">
    
    <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
      <h1 className="text-2xl font-bold text-center text-indigo-600 mb-6">
        Add User
      </h1>

      {error && <p className="text-red-500 mb-3">{error}</p>}

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">

        <input
          type="text"
          placeholder="Name"
          {...register("name", { required: "Name is required" })}
          className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}

        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: "Email is required" })}
          className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}

        <input
          type="date"
          {...register("dateOfBirth", { required: "Date of Birth is required" })}
          className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        />
        {errors.dateOfBirth && <p className="text-red-500 text-sm">{errors.dateOfBirth.message}</p>}

        <input
          type="text"
          placeholder="Mobile Number"
          {...register("mobileNumber")}
          className="w-full border rounded-xl px-3 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition duration-300"
        >
          {loading ? "Adding..." : "Add User"}
        </button>

      </form>
    </div>
  </div>
);
}

export default AddUser;