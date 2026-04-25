/*
  FILE PURPOSE:
  This file contains small reusable utility functions.
  These are helper functions that many components use.
  Keeping them here avoids repeating the same logic everywhere.

  WHAT THIS FILE DOES:
  - generateId()     → creates a unique number for new items (uses timestamp)
  - getStatusColor() → returns a Tailwind class based on status value
  - getPriorityColor() → returns a Tailwind class based on priority value

  HOW TO CHANGE FOR INTERVIEW:
  - If your domain has different statuses (e.g. "pending", "approved", "rejected")
    update getStatusColor() with those values and colors
  - If your domain has no priority — just delete getPriorityColor()
    and remove it from TaskCard and TaskTable
  - If you need more helpers — add them here
    Example: formatCurrency(amount) → returns "₹1,000"
    Example: formatDate(date) → returns "25 Apr 2025"
*/

// generates a unique id using current timestamp
// CHANGE: if your API returns IDs from the server, you won't need this
export const generateId = () => Date.now();

// returns Tailwind CSS classes based on status
// CHANGE: update the status strings to match your domain
// Example for ecommerce: "shipped" → blue, "delivered" → green, "cancelled" → red
export const getStatusColor = (status) => {
  if (status === "done") return "bg-green-100 text-green-700";
  if (status === "active") return "bg-blue-100 text-blue-700";
  if (status === "overdue") return "bg-red-100 text-red-700";
  return "bg-gray-100 text-gray-700"; // default fallback
};

// returns Tailwind CSS classes based on priority
// CHANGE: update priority strings to match your domain
// Example: "urgent", "normal", "low" — just change the string values
export const getPriorityColor = (priority) => {
  if (priority === "high") return "bg-red-100 text-red-700";
  if (priority === "medium") return "bg-yellow-100 text-yellow-700";
  if (priority === "low") return "bg-green-100 text-green-700";
  return "bg-gray-100 text-gray-700"; // default fallback
};