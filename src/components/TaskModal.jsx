// CHANGE: add more fields to show in the detail view
const TaskModal = ({ task, onClose }) => (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" onClick={onClose}>
    <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg" onClick={e => e.stopPropagation()}>
      <h2 className="text-xl font-bold mb-4">{task.title}</h2>
      <p className="text-gray-600 mb-3">{task.description}</p>
      <div className="space-y-2 text-sm">
        {/* CHANGE: show whichever fields are relevant */}
        <p><span className="font-medium">Status:</span> {task.status}</p>
        <p><span className="font-medium">Priority:</span> {task.priority}</p>
        <p><span className="font-medium">Due Date:</span> {task.dueDate}</p>
        <p><span className="font-medium">Assignee:</span> {task.assignee}</p>
      </div>
      <button onClick={onClose} className="mt-5 w-full bg-gray-100 py-2 rounded hover:bg-gray-200">Close</button>
    </div>
  </div>
);

export default TaskModal;
