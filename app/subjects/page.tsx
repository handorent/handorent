'use client';

import { useState } from 'react';
import { useStorage } from '@/app/hooks/useStorage';
import { Subject } from '@/app/types';
import { Plus, Trash2, BookOpen } from 'lucide-react';

export default function SubjectsPage() {
  const { state, updateState, isLoaded } = useStorage();
  const [newName, setNewName] = useState('');

  if (!isLoaded) return <div>Loading...</div>;

  const addSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const newSubject: Subject = {
      id: crypto.randomUUID(),
      name: newName.trim(),
    };

    updateState(prev => ({
      ...prev,
      subjects: [...prev.subjects, newSubject],
    }));
    setNewName('');
  };

  const removeSubject = (id: string) => {
    updateState(prev => ({
      ...prev,
      subjects: prev.subjects.filter(s => s.id !== id),
      timetable: prev.timetable.filter(entry => entry.subjectId !== id),
    }));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Subjects Management</h1>

      <form onSubmit={addSubject} className="mb-8 flex gap-4">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Enter subject name (e.g. Mathematics)..."
          className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-green-700 transition-colors"
        >
          <Plus size={20} />
          Add Subject
        </button>
      </form>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 font-semibold">Subject Name</th>
              <th className="px-6 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {state.subjects.length === 0 ? (
              <tr>
                <td colSpan={2} className="px-6 py-8 text-center text-gray-500 italic">
                  No subjects added yet.
                </td>
              </tr>
            ) : (
              state.subjects.map((subject) => (
                <tr key={subject.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                      <BookOpen size={16} />
                    </div>
                    {subject.name}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => removeSubject(subject.id)}
                      className="text-red-500 hover:text-red-700 p-2 transition-colors"
                      title="Remove Subject"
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
