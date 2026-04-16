import { TimetableEntry } from '@/app/types';

export interface Conflict {
  type: 'teacher' | 'room' | 'grade';
  entry1: TimetableEntry;
  entry2: TimetableEntry;
}

export function checkConflicts(timetable: TimetableEntry[], newEntry: TimetableEntry): Conflict[] {
  const conflicts: Conflict[] = [];

  for (const entry of timetable) {
    // If they are at the same time (day and period)
    if (entry.day === newEntry.day && entry.period === newEntry.period && entry.id !== newEntry.id) {

      // Teacher conflict: Same teacher in two places at once
      if (entry.teacherId === newEntry.teacherId) {
        conflicts.push({ type: 'teacher', entry1: entry, entry2: newEntry });
      }

      // Room conflict: Two classes in the same room
      if (entry.roomId === newEntry.roomId) {
        conflicts.push({ type: 'room', entry1: entry, entry2: newEntry });
      }

      // Grade conflict: Same grade having two different lessons (shouldn't happen in a proper grid but good to check)
      if (entry.gradeId === newEntry.gradeId) {
        conflicts.push({ type: 'grade', entry1: entry, entry2: newEntry });
      }
    }
  }

  return conflicts;
}
