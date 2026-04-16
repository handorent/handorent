'use client';

import { useState } from 'react';
import { useStorage } from '@/app/hooks/useStorage';
import { Teacher } from '@/app/types';
import { Plus, Trash2, User } from 'lucide-react';

export default function TeachersPage() {
  const { state, updateState, isLoaded } = useStorage();
  const [newName, setNewName] = useState('');

  if (!isLoaded) return <div>Loading...</div>;

  const addTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const newTeacher: Teacher = {
      id: crypto.randomUUID(),
      name: newName.trim(),
    };

    updateState(prev => ({
      ...prev,
      teachers: [...prev.teachers, newTeacher],
    }));
    setNewName('');
  };

  const removeTeacher = (id: string) => {
    updateState(prev => ({
      ...prev,
      teachers: prev.teachers.filter(t => t.id !== id),
      // Also cleanup timetable
      timetable: prev.timetable.filter(entry => entry.teacherId !== id),
    }));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Teachers Management</h1>

      <form onSubmit={addTeacher} className="mb-8 flex gap-4">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Enter teacher name..."
          className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors"
        >
          <Plus size={20} />
          Add Teacher
        </button>
      </form>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 font-semibold">Name</th>
              <th className="px-6 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {state.teachers.length === 0 ? (
              <tr>
                <td colSpan={2} className="px-6 py-8 text-center text-gray-500 italic">
                  No teachers added yet.
                </td>
              </tr>
            ) : (
              state.teachers.map((teacher) => (
                <tr key={teacher.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                      <User size={16} />
                    </div>
                    {teacher.name}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => removeTeacher(teacher.id)}
                      className="text-red-500 hover:text-red-700 p-2 transition-colors"
                      title="Remove Teacher"
                    >
                      <Trash2 size={20} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
