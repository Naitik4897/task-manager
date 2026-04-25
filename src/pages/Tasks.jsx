/*
  FILE PURPOSE:
  The main task list page. Most complex page in the app.
  Combines: search, filter, infinite scroll, grid/table view toggle,
  view modal, edit form, delete confirm modal.

  HOOKS USED AND WHY:
  - useState: local UI state (searchInput, viewMode, visibleCount, modals)
  - useEffect (x2): auto-focus search on mount + infinite scroll observer setup
  - useRef (x2): sentinelRef for scroll target + searchRef for auto-focus
  - useCallback: memoizes filter function so it doesn't recreate every render
  - useDebounce: delays search so we don't filter on every keystroke
  - useTask: reads global state + dispatch helpers from TaskContext

  WHEN INTERVIEWER ASKS ABOUT useCallback:
  - "useCallback memoizes a function — same function reference between renders"
  - "Without it — filteredTasks() is a new function object on every render"
  - "With it — only recreates when tasks, filter, or searchQuery changes"
  - "Used when passing functions to child components to prevent unnecessary re-renders"

  WHEN INTERVIEWER ASKS ABOUT useRef:
  - "useRef creates a mutable reference that doesn't cause re-render when changed"
  - "sentinelRef.current points to the invisible div at the bottom of the list"
  - "searchRef.current points to the search input so we can call .focus() on it"
  - "Unlike useState — changing ref.current does NOT re-render the component"

  WHEN INTERVIEWER ASKS ABOUT INFINITE SCROLL:
  - "IntersectionObserver watches when sentinelRef enters the viewport"
  - "When visible — we increase visibleCount by ITEMS_PER_PAGE"
  - "visibleTasks = tasks.slice(0, visibleCount) — shows only that many items"
  - "As user scrolls — more items appear automatically"

  HOW TO CHANGE FOR INTERVIEW:
  - Replace infinite scroll with pagination buttons (page 1, 2, 3...)
  - Add sorting: sort by date, priority, title
  - Change ITEMS_PER_PAGE to load more/less at once
  - Add bulk select + bulk delete feature
  - CHANGE: update filter logic to match your domain statuses
*/

import { useState, useEffect, useRef, useCallback } from "react";
import { useTask } from "../context/TaskContext";
import useDebounce from "../hooks/useDebounce";
import SearchBar from "../components/SearchBar";
import FilterTabs from "../components/FilterTabs";
import TaskCard from "../components/TaskCard";
import TaskTable from "../components/TaskTable";
import TaskModal from "../components/TaskModal";
import TaskForm from "../components/TaskForm";
import ConfirmModal from "../components/ConfirmModal";

// CHANGE: how many items load per scroll event
const ITEMS_PER_PAGE = 4;

const Tasks = () => {
  const { state, setFilter, setSearch, deleteTask } = useTask();

  // local UI state — not in global context because only this page needs it
  const [searchInput, setSearchInput] = useState("");
  const [viewMode, setViewMode] = useState("grid"); // "grid" or "table"
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [selectedTask, setSelectedTask] = useState(null); // task to show in detail modal
  const [editTask, setEditTask] = useState(null);          // task to pre-fill in form
  const [deleteId, setDeleteId] = useState(null);          // id of task to delete
  const [showForm, setShowForm] = useState(false);

  // useRef — references to DOM elements
  const sentinelRef = useRef(null); // invisible div at bottom — triggers more load
  const searchRef = useRef(null);   // search input — for auto-focus on mount

  // debounce the search input — only updates after 500ms of no typing
  const debouncedSearch = useDebounce(searchInput, 500);
  // CHANGE: increase delay if you're making API calls on search

  // auto-focus search input when page loads
  useEffect(() => {
    searchRef.current?.focus();
    // ?. = optional chaining — safe if ref is null
  }, []); // empty [] = runs once on mount only

  // sync debounced search value to global state
  useEffect(() => {
    setSearch(debouncedSearch);
  }, [debouncedSearch]); // runs whenever debouncedSearch changes

  // Infinite scroll setup using IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      // entries[0].isIntersecting = true when sentinel div is visible on screen
      if (entries[0].isIntersecting) {
        setVisibleCount((prev) => prev + ITEMS_PER_PAGE); // load more items
      }
    });
    if (sentinelRef.current) observer.observe(sentinelRef.current);
    return () => observer.disconnect(); // cleanup when component unmounts
  }, []); // CHANGE: add dependencies if observer needs to reset on filter change

  /*
    useCallback — memoizes this filter function
    Only recreates when tasks, filter, or searchQuery changes
    CHANGE: update filter and search logic to match your domain fields
    Example: if searching products by "name" instead of "title" — update below
  */
  const filteredTasks = useCallback(() => {
    return state.tasks.filter((task) => {
      // CHANGE: update "status" to your filter field name
      const matchFilter = state.filter === "all" || task.status === state.filter;
      // CHANGE: update "title" to whatever field you're searching on
      const matchSearch = task.title.toLowerCase().includes(state.searchQuery.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [state.tasks, state.filter, state.searchQuery]);

  const tasks = filteredTasks();
  const visibleTasks = tasks.slice(0, visibleCount); // only show up to visibleCount items

  // modal handlers
  const handleDelete = (id) => setDeleteId(id);         // open confirm modal
  const confirmDelete = () => { deleteTask(deleteId); setDeleteId(null); }; // confirmed delete
  const handleEdit = (task) => { setEditTask(task); setShowForm(true); };   // open edit form
  const handleView = (task) => setSelectedTask(task);    // open detail modal

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Tasks</h1>
        <div className="flex gap-2">
          {/* View toggle buttons — CHANGE: add more view modes */}
          <button onClick={() => setViewMode("grid")} className={`px-3 py-1 rounded border text-sm ${viewMode === "grid" ? "bg-blue-500 text-white" : "bg-white"}`}>Grid</button>
          <button onClick={() => setViewMode("table")} className={`px-3 py-1 rounded border text-sm ${viewMode === "table" ? "bg-blue-500 text-white" : "bg-white"}`}>Table</button>
          {/* Add Task button — clears editTask so form opens in "add" mode */}
          <button onClick={() => { setEditTask(null); setShowForm(true); }} className="px-3 py-1 rounded bg-green-500 text-white text-sm">+ Add Task</button>
        </div>
      </div>

      {/* SearchBar uses forwardRef so Tasks can pass searchRef to focus it */}
      <SearchBar ref={searchRef} value={searchInput} onChange={setSearchInput} />

      {/* Filter tabs — updates global filter state */}
      <FilterTabs active={state.filter} onChange={setFilter} />

      {/* Grid view — card layout */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {visibleTasks.map(task => (
            <TaskCard key={task.id} task={task} onView={handleView} onEdit={handleEdit} onDelete={handleDelete} />
            // key prop is required for lists — React uses it for efficient re-renders
          ))}
        </div>
      )}

      {/* Table view — CHANGE: add/remove columns in TaskTable component */}
      {viewMode === "table" && (
        <div className="mt-4">
          <TaskTable tasks={visibleTasks} onView={handleView} onEdit={handleEdit} onDelete={handleDelete} />
        </div>
      )}

      {/* Empty state */}
      {tasks.length === 0 && (
        <p className="text-center text-gray-400 mt-10">No tasks found. Try a different search or filter.</p>
      )}

      {/* Sentinel div — invisible, sits at bottom, triggers more items when visible */}
      <div ref={sentinelRef} className="h-4" />

      {/* Modals — rendered conditionally, only when state is set */}
      {selectedTask && <TaskModal task={selectedTask} onClose={() => setSelectedTask(null)} />}
      {showForm && <TaskForm task={editTask} onClose={() => { setShowForm(false); setEditTask(null); }} />}
      {deleteId && <ConfirmModal onConfirm={confirmDelete} onCancel={() => setDeleteId(null)} />}
    </div>
  );
};

export default Tasks;