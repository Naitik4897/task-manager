import React from 'react';
import { useForm } from 'react-hook-form';

const SimpleForm = ({ onSubmit }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  return (
    <form onSubmit={handleSubmit((data) => { onSubmit(data); reset(); })} className="space-y-4 p-4 bg-white rounded shadow max-w-md mx-auto">
      <div>
        <label className="block mb-1 font-medium">Name</label>
        <input {...register('name', { required: 'Name is required' })} className="w-full border px-2 py-1 rounded" />
        {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
      </div>
      <div>
        <label className="block mb-1 font-medium">Email</label>
        <input {...register('email', { required: 'Email is required' })} className="w-full border px-2 py-1 rounded" />
        {errors.email && <span className="text-red-500 text-sm">{errors.email.message}</span>}
      </div>
      <div>
        <label className="block mb-1 font-medium">Message</label>
        <textarea {...register('message', { required: 'Message is required' })} className="w-full border px-2 py-1 rounded" />
        {errors.message && <span className="text-red-500 text-sm">{errors.message.message}</span>}
      </div>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Submit</button>
    </form>
  );
};

export default SimpleForm;
