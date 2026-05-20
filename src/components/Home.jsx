// Homepage.jsx

import React from "react";
import { Link } from "react-router-dom";

function Homepage() {
  return (
    <div className="bg-gray-100 min-h-screen">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white py-24 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          
          {/* Left Content */}
          <div>
            <h1 className="text-5xl font-extrabold leading-tight mb-6">
              User Management System
            </h1>

            <p className="text-lg text-gray-100 mb-8">
              Manage users efficiently with a clean and modern dashboard.
              Add, view, and organize user information in one place.
            </p>

            <div className="flex gap-4">
              <Link
                to="/users/add"
                className="bg-white text-indigo-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition"
              >
                Add User
              </Link>

              <Link
                to="/users"
                className="border border-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-indigo-700 transition"
              >
                View Users
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Users"
              className="w-80 drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          
          <h2 className="text-4xl font-bold text-center text-indigo-700 mb-14">
            Features
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition">
              <div className="text-5xl mb-4">➕</div>
              <h3 className="text-2xl font-semibold mb-3 text-indigo-600">
                Add Users
              </h3>
              <p className="text-gray-600">
                Quickly add users with name, email, date of birth, and mobile number.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition">
              <div className="text-5xl mb-4">📋</div>
              <h3 className="text-2xl font-semibold mb-3 text-indigo-600">
                View User List
              </h3>
              <p className="text-gray-600">
                Easily browse and manage all registered users in one dashboard.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-2xl font-semibold mb-3 text-indigo-600">
                Fast & Responsive
              </h3>
              <p className="text-gray-600">
                Built with React and Tailwind CSS for smooth and responsive UI.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-indigo-700 text-white py-16 px-6 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Start Managing Users Today
        </h2>

        <p className="text-lg mb-8 text-indigo-100">
          Simple, modern, and powerful user management solution.
        </p>

        <Link
          to="/users/add"
          className="bg-white text-indigo-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-200 transition"
        >
          Get Started
        </Link>
      </section>
    </div>
  );
}

export default Homepage;