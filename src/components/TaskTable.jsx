import { getStatusColor, getPriorityColor } from "../utils/helpers";

// CHANGE: add/remove columns to match your domain
const TaskTable = ({ tasks, onView, onEdit, onDelete }) => (
  <div className="overflow-x-auto">
    <table className="w-full bg-white border rounded-lg text-sm">
      <thead className="bg-gray-50">
        <tr>
          {/* CHANGE: update column headers */}
          {["Title", "Priority", "Status", "Due Date", "Assignee", "Actions"].map(h => (
            <th key={h} className="text-left px-4 py-3 text-gray-600 font-medium">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {tasks.map(task => (
          <tr key={task.id} className="border-t hover:bg-gray-50">
            <td className="px-4 py-3 font-medium">{task.title}</td>
            <td className="px-4 py-3">
              <span className={`px-2 py-1 rounded-full text-xs ${getPriorityColor(task.priority)}`}>{task.priority}</span>
            </td>
            <td className="px-4 py-3">
              <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(task.status)}`}>{task.status}</span>
            </td>
            <td className="px-4 py-3 text-gray-500">{task.dueDate}</td>
            <td className="px-4 py-3 text-gray-500">{task.assignee}</td>
            <td className="px-4 py-3">
              <div className="flex gap-2">
                <button onClick={() => onView(task)} className="text-gray-500 hover:text-gray-700">View</button>
                <button onClick={() => onEdit(task)} className="text-blue-500 hover:text-blue-700">Edit</button>
                <button onClick={() => onDelete(task.id)} className="text-red-500 hover:text-red-700">Del</button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default TaskTable;