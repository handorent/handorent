'use client';

import { useState } from 'react';
import { useStorage } from '@/app/hooks/useStorage';
import { Room } from '@/app/types';
import { Plus, Trash2, DoorOpen } from 'lucide-react';

export default function RoomsPage() {
  const { state, updateState, isLoaded } = useStorage();
  const [newName, setNewName] = useState('');

  if (!isLoaded) return <div>Loading...</div>;

  const addRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const newRoom: Room = {
      id: crypto.randomUUID(),
      name: newName.trim(),
    };

    updateState(prev => ({
      ...prev,
      rooms: [...prev.rooms, newRoom],
    }));
    setNewName('');
  };

  const removeRoom = (id: string) => {
    updateState(prev => ({
      ...prev,
      rooms: prev.rooms.filter(r => r.id !== id),
      timetable: prev.timetable.filter(entry => entry.roomId !== id),
    }));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Rooms Management</h1>

      <form onSubmit={addRoom} className="mb-8 flex gap-4">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Enter room name (e.g. Lab 101)..."
          className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button
          type="submit"
          className="bg-purple-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-purple-700 transition-colors"
        >
          <Plus size={20} />
          Add Room
        </button>
      </form>

      <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-4 font-semibold">Room Name</th>
              <th className="px-6 py-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {state.rooms.length === 0 ? (
              <tr>
                <td colSpan={2} className="px-6 py-8 text-center text-gray-500 italic">
                  No rooms added yet.
                </td>
              </tr>
            ) : (
              state.rooms.map((room) => (
                <tr key={room.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center">
                      <DoorOpen size={16} />
                    </div>
                    {room.name}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => removeRoom(room.id)}
                      className="text-red-500 hover:text-red-700 p-2 transition-colors"
                      title="Remove Room"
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
