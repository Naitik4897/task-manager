/*
  FILE PURPOSE:
  A route guard — checks if user is logged in before showing a page.
  If not logged in — redirects to /login automatically.

  WHAT THIS FILE DOES:
  - Gets token from AuthContext using useAuth()
  - If token exists → renders Outlet (the actual protected page)
  - If no token → redirects to /login using Navigate

  WHEN INTERVIEWER ASKS:
  - "Outlet renders whatever child route matched inside this wrapper"
  - "Navigate replace={true} replaces history so back button doesn't go to protected page"
  - "This pattern is called a Protected Route or Route Guard"

  HOW TO CHANGE FOR INTERVIEW:
  - Add role check: if user.role !== "admin" → redirect to /unauthorized
  - Add subscription check: if !user.isPro → redirect to /upgrade
  - CHANGE redirect path from "/login" to whatever your login route is
*/

import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PrivateRoute = () => {
  const { token } = useAuth();
  // token exists → show the protected page (Outlet = child route content)
  // no token → send to login page
  // CHANGE: "/login" → your login route path
  return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;