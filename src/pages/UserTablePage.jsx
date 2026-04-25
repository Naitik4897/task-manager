import React, { useEffect, useState } from 'react';
import ConfirmModal from '../components/ConfirmModal';

// Using JSONPlaceholder API for demo: https://jsonplaceholder.typicode.com/users
const API_URL = 'https://jsonplaceholder.typicode.com/users';

const UserTablePage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [form, setForm] = useState({ first_name: '', last_name: '', email: '' });
  const [deleteId, setDeleteId] = useState(null);

  // Fetch users
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('API error');
      const json = await res.json();
      setUsers(Array.isArray(json) ? json : []);
    } catch (err) {
      setUsers([]);
      setError('Failed to fetch users');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add user (local only, since JSONPlaceholder doesn't support POST for users)
  const handleAdd = (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const newUser = {
        id: Date.now(),
        name: form.first_name + ' ' + form.last_name,
        username: form.first_name.toLowerCase(),
        email: form.email,
        first_name: form.first_name,
        last_name: form.last_name
      };
      setUsers([newUser, ...users]);
      setShowAddModal(false);
      setForm({ first_name: '', last_name: '', email: '' });
    } catch (err) {
      setError('Failed to add user');
    }
    setLoading(false);
  };

  // Edit user
  const handleEdit = (user) => {
    setSelectedUser(user);
    setForm({
      first_name: user.first_name || user.name.split(' ')[0] || '',
      last_name: user.last_name || user.name.split(' ')[1] || '',
      email: user.email || ''
    });
    setShowEditModal(true);
  };

  // Update user (local only)
  const handleUpdate = (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      setUsers(users.map(u =>
        u.id === selectedUser.id
          ? {
              ...u,
              name: form.first_name + ' ' + form.last_name,
              first_name: form.first_name,
              last_name: form.last_name,
              email: form.email
            }
          : u
      ));
      setShowEditModal(false);
      setSelectedUser(null);
      setForm({ first_name: '', last_name: '', email: '' });
    } catch (err) {
      setError('Failed to update user');
    }
    setLoading(false);
  };

  // Delete user (local only)
  const handleDelete = () => {
    setLoading(true);
    setError(null);
    try {
      setUsers(users.filter(u => u.id !== deleteId));
      setShowConfirmModal(false);
      setDeleteId(null);
    } catch (err) {
      setError('Failed to delete user');
    }
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">User Table (Open API CRUD)</h2>
      <button onClick={() => setShowAddModal(true)} className="mb-4 px-4 py-2 bg-blue-600 text-white rounded">Add User</button>
      {loading && <div className="mb-2 text-blue-600">Loading...</div>}
      {error && <div className="mb-2 text-red-600">{error}</div>}
      <table className="w-full border rounded">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">First Name</th>
            <th className="p-2 border">Last Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {(Array.isArray(users) ? users : []).map(user => (
            <tr key={user.id}>
              <td className="p-2 border">{user.id}</td>
              <td className="p-2 border">{user.first_name || (user.name ? user.name.split(' ')[0] : '')}</td>
              <td className="p-2 border">{user.last_name || (user.name ? user.name.split(' ')[1] : '')}</td>
              <td className="p-2 border">{user.email}</td>
              <td className="p-2 border">
                <button onClick={() => handleEdit(user)} className="px-2 py-1 bg-yellow-400 rounded text-xs mr-2">Edit</button>
                <button onClick={() => { setDeleteId(user.id); setShowConfirmModal(true); }} className="px-2 py-1 bg-red-500 text-white rounded text-xs">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow w-80">
            <h3 className="text-lg font-semibold mb-4">Add User</h3>
            <form onSubmit={handleAdd} className="space-y-3">
              <input name="first_name" value={form.first_name} onChange={handleChange} placeholder="First Name" className="w-full border px-2 py-1 rounded" required />
              <input name="last_name" value={form.last_name} onChange={handleChange} placeholder="Last Name" className="w-full border px-2 py-1 rounded" required />
              <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full border px-2 py-1 rounded" required />
              <div className="flex gap-2 justify-end">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-3 py-1 bg-gray-300 rounded">Cancel</button>
                <button type="submit" className="px-3 py-1 bg-blue-600 text-white rounded">Add</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow w-80">
            <h3 className="text-lg font-semibold mb-4">Edit User</h3>
            <form onSubmit={handleUpdate} className="space-y-3">
              <input name="first_name" value={form.first_name} onChange={handleChange} placeholder="First Name" className="w-full border px-2 py-1 rounded" required />
              <input name="last_name" value={form.last_name} onChange={handleChange} placeholder="Last Name" className="w-full border px-2 py-1 rounded" required />
              <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full border px-2 py-1 rounded" required />
              <div className="flex gap-2 justify-end">
                <button type="button" onClick={() => setShowEditModal(false)} className="px-3 py-1 bg-gray-300 rounded">Cancel</button>
                <button type="submit" className="px-3 py-1 bg-blue-600 text-white rounded">Update</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Confirm Delete Modal */}
      {showConfirmModal && (
        <ConfirmModal
          message="Are you sure you want to delete this user?"
          onConfirm={handleDelete}
          onCancel={() => { setShowConfirmModal(false); setDeleteId(null); }}
        />
      )}
    </div>
  );
};

export default UserTablePage;
