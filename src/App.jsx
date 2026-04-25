/*
  FILE PURPOSE:
  The root component of the app. Sets up routing and wraps
  everything with the global context providers.

  WHAT THIS FILE DOES:
  - BrowserRouter: enables URL-based routing for the whole app
  - AuthProvider: gives ALL components access to auth state
  - TaskProvider: gives ALL components access to task state
  - Routes: defines which component to show for which URL path
  - PrivateRoute: protects routes that need login

  ROUTE STRUCTURE:
  /login        → Login page (public — anyone can visit)
  /             → Dashboard (protected — must be logged in)
  /tasks        → Tasks page (protected — must be logged in)
  *             → NotFound 404 page (catches all unknown URLs)

  WHEN INTERVIEWER ASKS ABOUT REACT ROUTER:
  - "BrowserRouter wraps everything to enable routing"
  - "Route path='/' element={<Component/>} — shows that component for that URL"
  - "Navigate redirects to another URL"
  - "Outlet in PrivateRoute renders the matched child route"
  - "useNavigate() hook used to programmatically go to a route"

  HOW TO CHANGE FOR INTERVIEW:
  - Add more routes: /users, /reports, /settings, /products
  - Add more providers if you create new contexts
  - Move Navbar inside a layout component to avoid repeating it
  - Add route params: path="/tasks/:id" for task detail page
*/

import React from 'react';

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { TaskProvider } from "./context/TaskContext";
import PrivateRoute from "./components/PrivateRoute";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";

import NotFound from "./pages/NotFound";
import SimpleFormPage from "./pages/SimpleFormPage";
import UserTablePage from "./pages/UserTablePage";

function App() {
  return (
    <BrowserRouter>
      {/* AuthProvider must wrap TaskProvider so auth is available everywhere */}
      <AuthProvider>
        {/* TaskProvider wraps the routes so task state is available on all pages */}
        <TaskProvider>
          <Routes>

            {/* PUBLIC ROUTE — no login needed */}
            {/* CHANGE: add more public routes here (register, forgot password) */}
            <Route path="/login" element={<Login />} />

            {/* PROTECTED ROUTES — PrivateRoute checks token before rendering */}
            {/* CHANGE: add more protected routes inside this block */}
            <Route element={<PrivateRoute />}>
              <Route path="/" element={<><Navbar /><Dashboard /></>} />
              <Route path="/tasks" element={<><Navbar /><Tasks /></>} />
              <Route path="/simple-form" element={<><Navbar /><SimpleFormPage /></>} />
              <Route path="/users-table" element={<><Navbar /><UserTablePage /></>} />
              {/* CHANGE: add more routes like: */}
              {/* <Route path="/users" element={<><Navbar /><Users /></>} /> */}
            </Route>

            {/* 404 — catches any URL not matched above */}
            <Route path="*" element={<NotFound />} />

          </Routes>
        </TaskProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;