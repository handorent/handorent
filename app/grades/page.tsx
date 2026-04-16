'use client';

import { useState } from 'react';
import { useStorage } from '@/app/hooks/useStorage';
import { Grade } from '@/app/types';
import { Plus, Trash2, GraduationCap } from 'lucide-react';

export default function GradesPage() {
  const { state, updateState, isLoaded } = useStorage();
  const [newName, setNewName] = useState('');

  if (!isLoaded) return <div>Loading...</div>;

  const addGrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const newGrade: Grade = {
      id: crypto.randomUUID(),
      name: newName.trim(),
    };

    updateState(prev => ({
      ...prev,
      grades: [...prev.grades, newGrade],
    }));
    setNewName('');
  };

  const removeGrade = (id: string) => {
    updateState(prev => ({
      ...prev,
      grades: prev.grades.filter(g => g.id !== id),
      timetable: prev.timetable.filter(entry => entry.gradeId !== id),
    }));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Grades & Classes</h1>

      <form onSubmit={addGrade} className="mb-8 flex gap-4">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Enter grade/class name (e.g. Grade 10-A)..."
          className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button
          type="submit"
          className="bg-orange-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-orange-700 transition-colors"
        >
          <Plus size={20} />
          Add Grade
        </button>
      </form>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 font-semibold">Grade/Class Name</th>
              <th className="px-6 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {state.grades.length === 0 ? (
              <tr>
                <td colSpan={2} className="px-6 py-8 text-center text-gray-500 italic">
                  No grades added yet.
                </td>
              </tr>
            ) : (
              state.grades.map((grade) => (
                <tr key={grade.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center">
                      <GraduationCap size={16} />
                    </div>
                    {grade.name}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => removeGrade(grade.id)}
                      className="text-red-500 hover:text-red-700 p-2 transition-colors"
                      title="Remove Grade"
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
