'use client';

import { useState, useMemo } from 'react';
import { useStorage } from '@/app/hooks/useStorage';
import TimetableGrid from './components/TimetableGrid';
import { checkConflicts, Conflict } from '@/app/lib/scheduler';
import { TimetableEntry } from '@/app/types';
import { X, Save, AlertTriangle } from 'lucide-react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const PERIODS = [1, 2, 3, 4, 5, 6, 7, 8];

export default function TimetablePage() {
  const { state, updateState, isLoaded } = useStorage();
  const [selectedCell, setSelectedCell] = useState<{ day: number; period: number } | null>(null);

  // Form state
  const [formData, setFormData] = useState({
    gradeId: '',
    subjectId: '',
    teacherId: '',
    roomId: ''
  });

  const conflicts = useMemo(() => {
    const allConflicts: Conflict[] = [];
    const seen = new Set<string>();

    for (const entry of state.timetable) {
      const entryConflicts = checkConflicts(state.timetable, entry);
      for (const conflict of entryConflicts) {
        const key = [conflict.entry1.id, conflict.entry2.id].sort().join('-');
        if (!seen.has(key)) {
          allConflicts.push(conflict);
          seen.add(key);
        }
      }
    }
    return allConflicts;
  }, [state.timetable]);

  if (!isLoaded) return <div>Loading...</div>;

  const handleCellClick = (day: number, period: number) => {
    setSelectedCell({ day, period });
    setFormData({
      gradeId: state.grades[0]?.id || '',
      subjectId: state.subjects[0]?.id || '',
      teacherId: state.teachers[0]?.id || '',
      roomId: state.rooms[0]?.id || ''
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCell) return;

    const newEntry: TimetableEntry = {
      id: crypto.randomUUID(),
      day: selectedCell.day,
      period: selectedCell.period,
      ...formData
    };

    updateState(prev => ({
      ...prev,
      timetable: [...prev.timetable, newEntry]
    }));

    setSelectedCell(null);
  };

  const removeEntry = (id: string) => {
    updateState(prev => ({
      ...prev,
      timetable: prev.timetable.filter(e => e.id !== id)
    }));
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">School Timetable</h1>
        {conflicts.length > 0 && (
          <div className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-lg border border-red-200">
            <AlertTriangle size={20} />
            <span className="font-semibold">{conflicts.length} Conflicts Detected</span>
          </div>
        )}
      </div>

      <TimetableGrid
        days={DAYS}
        periods={PERIODS}
        entries={state.timetable}
        teachers={state.teachers}
        subjects={state.subjects}
        rooms={state.rooms}
        grades={state.grades}
        onCellClick={handleCellClick}
        conflicts={conflicts}
      />

      {/* Entry Modal */}
      {selectedCell && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">
                Assign Lesson: {DAYS[selectedCell.day]}, Period {selectedCell.period}
              </h2>
              <button onClick={() => setSelectedCell(null)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Grade/Class</label>
                <select
                  className="w-full p-2 border rounded-lg"
                  value={formData.gradeId}
                  onChange={e => setFormData({...formData, gradeId: e.target.value})}
                  required
                >
                  <option value="">Select Grade</option>
                  {state.grades.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Subject</label>
                <select
                  className="w-full p-2 border rounded-lg"
                  value={formData.subjectId}
                  onChange={e => setFormData({...formData, subjectId: e.target.value})}
                  required
                >
                  <option value="">Select Subject</option>
                  {state.subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Teacher</label>
                <select
                  className="w-full p-2 border rounded-lg"
                  value={formData.teacherId}
                  onChange={e => setFormData({...formData, teacherId: e.target.value})}
                  required
                >
                  <option value="">Select Teacher</option>
                  {state.teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Room</label>
                <select
                  className="w-full p-2 border rounded-lg"
                  value={formData.roomId}
                  onChange={e => setFormData({...formData, roomId: e.target.value})}
                  required
                >
                  <option value="">Select Room</option>
                  {state.rooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Save size={20} />
                  Save Assignment
                </button>
              </div>
            </form>

            <div className="mt-6 pt-6 border-t">
              <h3 className="text-sm font-semibold mb-3">Current Assignments in this Slot</h3>
              <div className="space-y-2">
                {state.timetable
                  .filter(e => e.day === selectedCell.day && e.period === selectedCell.period)
                  .map(entry => {
                    const subject = state.subjects.find(s => s.id === entry.subjectId);
                    const grade = state.grades.find(g => g.id === entry.gradeId);
                    return (
                      <div key={entry.id} className="flex justify-between items-center bg-gray-50 p-2 rounded border">
                        <span className="text-sm">{grade?.name}: {subject?.name}</span>
                        <button
                          onClick={() => removeEntry(entry.id)}
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    );
                  })
                }
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
