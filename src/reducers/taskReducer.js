/*
  FILE PURPOSE:
  This is the brain of your app's state management using useReducer.
  useReducer is like useState but for complex state with multiple actions.
  
  WHAT THIS FILE DOES:
  - Defines initialState → the starting shape of your data
  - Defines taskReducer → a function that handles state changes
  - Each "case" in the switch handles one type of action
  - Returns a NEW state object every time (never mutates old state)

  WHEN INTERVIEWER ASKS ABOUT useReducer:
  - "It is like a Redux pattern but built into React"
  - "dispatch({ type: 'ADD_TASK', payload: data }) triggers the reducer"
  - "The reducer receives current state + action, returns new state"
  - "We use it instead of multiple useStates when state is complex"

  HOW TO CHANGE FOR INTERVIEW:
  - Rename "tasks" to your entity: products, users, orders
  - Add new action types if needed: "TOGGLE_STATUS", "SORT_BY_DATE"
  - Add new fields to initialState if needed: "sortOrder", "page"
  - The shape of initialState decides what your whole app can track
*/

// initialState — starting data when app loads
// CHANGE: rename "tasks" → "products" / "users" / "orders" etc.
// CHANGE: add more fields if you need to track more global state
export const initialState = {
  tasks: [],          // CHANGE: your main data list
  filter: "all",      // CHANGE: default filter tab value
  searchQuery: "",    // stores the current search text
};

const taskReducer = (state, action) => {
  switch (action.type) {

    case "SET_TASKS":
      /*
        WHAT: sets all tasks at once (used on initial load)
        WHEN: called in TaskContext useEffect when app starts
        PAYLOAD: array of task objects from mockData or API
        CHANGE: rename "tasks" to your entity name
      */
      return { ...state, tasks: action.payload };

    case "ADD_TASK":
      /*
        WHAT: adds one new task to the beginning of the list
        WHEN: called when user submits the TaskForm (step 3)
        PAYLOAD: one task object with all fields filled
        CHANGE: rename "tasks" to your entity
        NOTE: ...state.tasks keeps all old tasks, we just prepend new one
      */
      return { ...state, tasks: [action.payload, ...state.tasks] };

    case "UPDATE_TASK":
      /*
        WHAT: finds the matching task by id and replaces it
        WHEN: called when user edits an existing task
        PAYLOAD: updated task object (must have same id)
        CHANGE: if your id field is named differently (e.g. "_id"), update t.id
        HOW: map() loops all tasks, replaces only the matching one
      */
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };

    case "DELETE_TASK":
      /*
        WHAT: removes one task from the list by id
        WHEN: called when user confirms delete in ConfirmModal
        PAYLOAD: just the id number (not the whole object)
        CHANGE: if your id field is "_id" — update t.id to t._id
        HOW: filter() keeps all tasks EXCEPT the deleted one
      */
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
      };

    case "SET_FILTER":
      /*
        WHAT: updates which filter tab is active
        WHEN: called when user clicks a filter tab (All/Active/Done/Overdue)
        PAYLOAD: string value like "all", "active", "done", "overdue"
        CHANGE: add more filter values in FilterTabs.jsx to match
      */
      return { ...state, filter: action.payload };

    case "SET_SEARCH":
      /*
        WHAT: updates the search query in global state
        WHEN: called from Tasks.jsx when debounced search value changes
        PAYLOAD: the search string typed by user
        NOTE: actual filtering happens in Tasks.jsx using this value
      */
      return { ...state, searchQuery: action.payload };

    default:
      // always return state if action type is unknown
      return state;
  }
};

export default taskReducer;