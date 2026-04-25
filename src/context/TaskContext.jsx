/*
  FILE PURPOSE:
  Manages all task data for the entire app using Context API + useReducer.
  This is the global store — like a mini Redux but built into React.

  WHAT THIS FILE DOES:
  - Creates TaskContext (the container for task state)
  - Connects useReducer (from taskReducer.js) to provide global state
  - Loads mock data on app start using useEffect
  - Provides helper functions: addTask, updateTask, deleteTask, setFilter, setSearch
  - useTask() is a shortcut custom hook to access this context

  WHEN INTERVIEWER ASKS ABOUT useReducer:
  - "useReducer(reducer, initialState) returns [state, dispatch]"
  - "state has all your data — tasks, filter, searchQuery"
  - "dispatch sends an action to the reducer to update state"
  - "We wrap dispatch in helper functions so components don't need to know action types"

  WHEN INTERVIEWER ASKS ABOUT CONTEXT + useReducer TOGETHER:
  - "Context provides data globally, useReducer manages complex state changes"
  - "Together they replace Redux for medium-sized apps"

  HOW TO CHANGE FOR INTERVIEW:
  - Rename TaskContext → ProductContext, OrderContext, UserContext
  - Rename all helper functions to match: addProduct, deleteOrder etc.
  - Replace mockTasks in useEffect with a real API call
  - Add more helper functions if new action types added to reducer
*/

import { createContext, useContext, useReducer, useEffect } from "react";
import taskReducer, { initialState } from "../reducers/taskReducer";
import { mockTasks } from "../utils/mockData";

// Step 1: create the context
// CHANGE: rename to match your domain
const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  /*
    useReducer explanation:
    - state = { tasks: [], filter: "all", searchQuery: "" }
    - dispatch = function to send actions to the reducer
    - taskReducer = the function that handles each action type
    - initialState = the starting values
  */
  const [state, dispatch] = useReducer(taskReducer, initialState);

  useEffect(() => {
    /*
      Loads initial data when app starts (runs once — empty dependency array)
      CHANGE: replace mockTasks with a real API fetch like this:
        fetch("/api/tasks")
          .then(res => res.json())
          .then(data => dispatch({ type: "SET_TASKS", payload: data }))
    */
    dispatch({ type: "SET_TASKS", payload: mockTasks });
  }, []); // empty [] = runs only once on mount

  // Helper functions — wrap dispatch so components stay clean
  // CHANGE: rename these to match your domain (addProduct, deleteOrder etc.)

  const addTask = (task) => dispatch({ type: "ADD_TASK", payload: task });
  // adds new task to top of list

  const updateTask = (task) => dispatch({ type: "UPDATE_TASK", payload: task });
  // finds task by id and replaces it with updated version

  const deleteTask = (id) => dispatch({ type: "DELETE_TASK", payload: id });
  // removes task with matching id from list

  const setFilter = (filter) => dispatch({ type: "SET_FILTER", payload: filter });
  // updates which filter tab is active (all/active/done/overdue)

  const setSearch = (query) => dispatch({ type: "SET_SEARCH", payload: query });
  // updates search query used to filter task list

  return (
    // CHANGE: add more values to the Provider if needed
    <TaskContext.Provider value={{ state, addTask, updateTask, deleteTask, setFilter, setSearch }}>
      {children}
    </TaskContext.Provider>
  );
};

// shortcut hook — USAGE: const { state, addTask } = useTask()
export const useTask = () => useContext(TaskContext);