export interface Teacher {
  id: string;
  name: string;
}

export interface Subject {
  id: string;
  name: string;
}

export interface Room {
  id: string;
  name: string;
}

export interface Grade {
  id: string;
  name: string;
}

export interface TimetableEntry {
  id: string;
  gradeId: string;
  subjectId: string;
  teacherId: string;
  roomId: string;
  day: number; // 0-4 for Mon-Fri
  period: number; // 1-indexed
}

export interface SchoolState {
  teachers: Teacher[];
  subjects: Subject[];
  rooms: Room[];
  grades: Grade[];
  timetable: TimetableEntry[];
}
