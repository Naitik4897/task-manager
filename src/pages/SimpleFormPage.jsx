import React, { useEffect, useState } from 'react';
import SimpleForm from '../components/SimpleForm';

// Dummy API endpoint for demonstration
const API_URL = 'https://jsonplaceholder.typicode.com/posts';

const SimpleFormPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch data
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL);
      const json = await res.json();
      setData(json.slice(0, 5)); // Only show 5 for demo
    } catch (err) {
      setError('Failed to fetch data');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Create (POST)
  const handleCreate = async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const newItem = await res.json();
      setData([newItem, ...data]);
    } catch (err) {
      setError('Failed to create');
    }
    setLoading(false);
  };

  // Update (PUT)
  const handleUpdate = async (id, updatedFields) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/${id}` , {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedFields),
      });
      const updated = await res.json();
      setData(data.map(item => item.id === id ? { ...item, ...updated } : item));
    } catch (err) {
      setError('Failed to update');
    }
    setLoading(false);
  };

  // Delete (DELETE)
  const handleDelete = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setData(data.filter(item => item.id !== id));
    } catch (err) {
      setError('Failed to delete');
    }
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Simple Form (React Hook Form + API)</h2>
      <SimpleForm onSubmit={handleCreate} />
      {loading && <div className="mt-4 text-blue-600">Loading...</div>}
      {error && <div className="mt-4 text-red-600">{error}</div>}
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-2">API Data (Demo)</h3>
        <ul className="space-y-2">
          {data.map(item => (
            <li key={item.id} className="border p-3 rounded flex justify-between items-center">
              <div>
                <div className="font-medium">{item.name || item.title}</div>
                <div className="text-sm text-gray-600">{item.email || item.body}</div>
                <div className="text-xs text-gray-400">ID: {item.id}</div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleUpdate(item.id, { name: 'Updated Name' })} className="px-2 py-1 bg-yellow-400 rounded text-xs">Update</button>
                <button onClick={() => handleDelete(item.id)} className="px-2 py-1 bg-red-500 text-white rounded text-xs">Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default SimpleFormPage;
