// Footer.jsx

import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-3">
            User Management
          </h2>
          <p className="text-gray-400">
            A modern React application to manage users efficiently and easily.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">
            Quick Links
          </h3>

          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:text-white transition">
                Home
              </a>
            </li>

            <li>
              <a href="/users/add" className="hover:text-white transition">
                Add User
              </a>
            </li>

            <li>
              <a href="/users" className="hover:text-white transition">
                User List
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-3">
            Contact
          </h3>

          <p>Email: support@usermanagement.com</p>
          <p>Phone: +91 9491351477</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-8 pt-5 text-center text-gray-500">
        © 2026 User Management System. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;