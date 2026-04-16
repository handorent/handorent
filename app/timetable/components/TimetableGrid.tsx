'use client';

import { TimetableEntry, Teacher, Subject, Room, Grade } from '@/app/types';
import { Conflict } from '@/app/lib/scheduler';
import { AlertCircle } from 'lucide-react';

interface TimetableGridProps {
  days: string[];
  periods: number[];
  entries: TimetableEntry[];
  teachers: Teacher[];
  subjects: Subject[];
  rooms: Room[];
  grades: Grade[];
  onCellClick: (day: number, period: number) => void;
  conflicts: Conflict[];
}

export default function TimetableGrid({
  days,
  periods,
  entries,
  teachers,
  subjects,
  rooms,
  grades,
  onCellClick,
  conflicts
}: TimetableGridProps) {

  const getEntryAt = (day: number, period: number) => {
    return entries.filter(e => e.day === day && e.period === period);
  };

  const getConflictForEntry = (entryId: string) => {
    return conflicts.find(c => c.entry1.id === entryId || c.entry2.id === entryId);
  };

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-sm border">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="p-4 border bg-gray-50 font-semibold w-24">Period</th>
            {days.map((day) => (
              <th key={day} className="p-4 border bg-gray-50 font-semibold">{day}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {periods.map((period) => (
            <tr key={period}>
              <td className="p-4 border text-center bg-gray-50 font-medium">
                {period}
              </td>
              {days.map((_, dayIndex) => {
                const cellEntries = getEntryAt(dayIndex, period);
                return (
                  <td
                    key={`${dayIndex}-${period}`}
                    className="p-2 border h-32 vertical-top hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => onCellClick(dayIndex, period)}
                  >
                    <div className="flex flex-col gap-2 h-full">
                      {cellEntries.map(entry => {
                        const subject = subjects.find(s => s.id === entry.subjectId);
                        const teacher = teachers.find(t => t.id === entry.teacherId);
                        const room = rooms.find(r => r.id === entry.roomId);
                        const grade = grades.find(g => g.id === entry.gradeId);
                        const conflict = getConflictForEntry(entry.id);

                        return (
                          <div
                            key={entry.id}
                            className={`p-2 rounded text-xs border ${
                              conflict ? 'bg-red-50 border-red-200 text-red-700' : 'bg-blue-50 border-blue-200 text-blue-700'
                            }`}
                          >
                            <div className="font-bold flex justify-between items-start">
                              <span>{subject?.name || 'Unknown'}</span>
                              {conflict && <AlertCircle size={14} className="text-red-500" />}
                            </div>
                            <div>{grade?.name}</div>
                            <div>{teacher?.name}</div>
                            <div className="mt-1 text-[10px] uppercase font-semibold text-gray-500">{room?.name}</div>
                          </div>
                        );
                      })}
                      {cellEntries.length === 0 && (
                        <div className="flex-1 flex items-center justify-center text-gray-300 text-[10px] uppercase">
                          Empty
                        </div>
                      )}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
