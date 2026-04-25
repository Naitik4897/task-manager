import { getStatusColor, getPriorityColor } from "../utils/helpers";

// CHANGE: add/remove fields shown on the card
const TaskCard = ({ task, onView, onEdit, onDelete }) => (
  <div className="bg-white border rounded-lg p-4 hover:shadow transition">
    <div className="flex justify-between items-start mb-2">
      <h3 className="font-semibold text-gray-800">{task.title}</h3>
      {/* CHANGE: swap priority with any badge field */}
      <span className={`text-xs px-2 py-1 rounded-full font-medium ${getPriorityColor(task.priority)}`}>
        {task.priority}
      </span>
    </div>
    <p className="text-sm text-gray-500 mb-3">{task.description}</p>
    <div className="flex justify-between items-center">
      {/* CHANGE: swap status with any status field */}
      <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(task.status)}`}>{task.status}</span>
      <span className="text-xs text-gray-400">{task.dueDate}</span>
    </div>
    <div className="flex gap-2 mt-3">
      <button onClick={() => onView(task)} className="flex-1 text-sm border py-1 rounded hover:bg-gray-50">View</button>
      <button onClick={() => onEdit(task)} className="flex-1 text-sm border py-1 rounded text-blue-600 hover:bg-blue-50">Edit</button>
      <button onClick={() => onDelete(task.id)} className="flex-1 text-sm border py-1 rounded text-red-500 hover:bg-red-50">Delete</button>
    </div>
  </div>
);

export default TaskCard;