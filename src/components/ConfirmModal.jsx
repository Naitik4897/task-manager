// CHANGE: update message to match your domain action
const ConfirmModal = ({ onConfirm, onCancel }) => (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-lg shadow-lg w-80 text-center">
      <p className="text-lg font-semibold mb-2">Delete this task?</p>
      <p className="text-sm text-gray-500 mb-5">This action cannot be undone.</p>
      <div className="flex gap-3">
        <button onClick={onCancel} className="flex-1 border py-2 rounded hover:bg-gray-100">Cancel</button>
        <button onClick={onConfirm} className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600">Delete</button>
      </div>
    </div>
  </div>
);

export default ConfirmModal;