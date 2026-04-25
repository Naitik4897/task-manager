/*
  FILE PURPOSE:
  This is your fake database. When there is no real API, 
  you use this data to show on screen.
  
  WHAT THIS FILE DOES:
  - Exports an array of task objects
  - Each object has: id, title, description, priority, status, dueDate, assignee
  - This data is loaded into TaskContext on app start
  
  HOW TO CHANGE FOR INTERVIEW:
  - If they say "make an ecommerce app" — change tasks to products
    Example: { id:1, name:"Laptop", price:999, category:"electronics", stock:50 }
  - If they say "make a user management app" — change to users
    Example: { id:1, name:"Naitik", email:"n@gmail.com", role:"admin", status:"active" }
  - Just change the field names — everything else in the app will follow
*/

export const mockTasks = [
  // CHANGE: replace these objects with your domain data
  // MUST HAVE: always keep an "id" field — used for update/delete
  // MUST HAVE: keep a "status" field — used for filter tabs
  { id: 1, title: "Build login page", description: "Create auth UI", priority: "high", status: "active", dueDate: "2025-05-01", assignee: "Naitik" },
  { id: 2, title: "Setup database", description: "MongoDB schema design", priority: "medium", status: "done", dueDate: "2025-04-20", assignee: "Raj" },
  { id: 3, title: "Write unit tests", description: "Jest test cases", priority: "low", status: "active", dueDate: "2025-04-10", assignee: "Naitik" },
  { id: 4, title: "Deploy to server", description: "Setup CI/CD pipeline", priority: "high", status: "overdue", dueDate: "2025-03-01", assignee: "Raj" },
  { id: 5, title: "Design dashboard", description: "Figma to React", priority: "medium", status: "active", dueDate: "2025-05-10", assignee: "Naitik" },
  { id: 6, title: "API integration", description: "Connect frontend to backend", priority: "high", status: "done", dueDate: "2025-04-25", assignee: "Raj" },
  { id: 7, title: "Code review", description: "Review PR from teammates", priority: "low", status: "active", dueDate: "2025-05-05", assignee: "Naitik" },
  { id: 8, title: "Fix payment bug", description: "Stripe integration issue", priority: "high", status: "overdue", dueDate: "2025-03-15", assignee: "Raj" },
];