/*
  FILE PURPOSE:
  Top navigation bar shown on all protected pages.
  Shows nav links, current user name, and logout button.

  WHAT THIS FILE DOES:
  - Uses useAuth() to get user name and logout function
  - Uses useNavigate() to redirect to /login after logout
  - Uses Link for client-side navigation (no page refresh)

  WHEN INTERVIEWER ASKS:
  - "Link is from React Router — it changes URL without page reload"
  - "useNavigate() is used for programmatic navigation (after form submit, logout)"
  - "Link is for user-click navigation, useNavigate is for code-triggered navigation"

  HOW TO CHANGE FOR INTERVIEW:
  - Add more nav links for your new routes
  - Add active link styling using NavLink instead of Link
  - Add a theme toggle button
  - Show user avatar instead of just name
  - CHANGE: update route paths to match your app
*/

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();                 // clears token and user from context + localStorage
    navigate("/login");       // sends user to login page
    // CHANGE: change "/login" to your login route
  };

  return (
    <nav className="bg-white border-b px-6 py-3 flex items-center justify-between">
      <div className="flex gap-6">
        {/* CHANGE: update these paths and labels for your app */}
        <Link to="/" className="font-semibold text-blue-600">Dashboard</Link>
        <Link to="/tasks" className="text-gray-600 hover:text-blue-600">Tasks</Link>
        <Link to="/simple-form" className="text-gray-600 hover:text-blue-600">Simple Form</Link>
        <Link to="/users-table" className="text-gray-600 hover:text-blue-600">Users Table</Link>
        {/* ADD MORE LINKS: <Link to="/users">Users</Link> */}
      </div>
      <div className="flex items-center gap-4">
        {/* CHANGE: show user.role or user.avatar instead of user.name */}
        <span className="text-sm text-gray-600">Hi, {user?.name}</span>
        <button onClick={handleLogout} className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;