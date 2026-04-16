'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { useStorage } from '@/app/hooks/useStorage';
import { checkConflicts } from '@/app/lib/scheduler';
import {
  Users,
  BookOpen,
  DoorOpen,
  GraduationCap,
  PlusCircle,
  AlertTriangle
} from 'lucide-react';

export default function Home() {
  const { state, isLoaded } = useStorage();

  const hasConflicts = useMemo(() => {
    for (const entry of state.timetable) {
      if (checkConflicts(state.timetable, entry).length > 0) return true;
    }
    return false;
  }, [state.timetable]);

  if (!isLoaded) return <div>Loading...</div>;

  const stats = [
    { label: 'Teachers', value: state.teachers.length, icon: Users, color: 'bg-blue-500' },
    { label: 'Subjects', value: state.subjects.length, icon: BookOpen, color: 'bg-green-500' },
    { label: 'Rooms', value: state.rooms.length, icon: DoorOpen, color: 'bg-purple-500' },
    { label: 'Grades', value: state.grades.length, icon: GraduationCap, color: 'bg-orange-500' },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Welcome to Timetable Master</h1>
        <p className="text-gray-600 text-lg">Manage your school&apos;s schedule with ease and precision.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className={`w-12 h-12 ${stat.color} text-white rounded-lg flex items-center justify-center mb-4`}>
              <stat.icon size={24} />
            </div>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="text-gray-500 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border shadow-sm">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <PlusCircle className="text-blue-600" />
            Quick Actions
          </h2>
          <div className="space-y-4">
            <Link href="/teachers" className="block p-4 border rounded-xl hover:bg-gray-50 transition-colors">
              <div className="font-semibold">Manage Teachers</div>
              <div className="text-sm text-gray-500">Add or remove teaching staff members</div>
            </Link>
            <Link href="/timetable" className="block p-4 border rounded-xl hover:bg-gray-50 transition-colors bg-blue-50 border-blue-100">
              <div className="font-semibold text-blue-700">Open Timetable</div>
              <div className="text-sm text-blue-600">View and edit the master schedule</div>
            </Link>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border shadow-sm">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <AlertTriangle className="text-orange-500" />
            System Status
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 border rounded-xl">
              <span>Timetable Entries</span>
              <span className="font-bold">{state.timetable.length}</span>
            </div>
            <div className={`flex justify-between items-center p-4 border rounded-xl ${state.timetable.length > 0 ? (hasConflicts ? 'bg-red-50 border-red-100' : 'bg-green-50 border-green-100') : ''}`}>
              <span>Conflict Status</span>
              <span className={`font-bold ${hasConflicts ? 'text-red-600' : 'text-green-600'}`}>
                {state.timetable.length === 0 ? 'No Data' : (hasConflicts ? 'Conflicts Found' : 'All Clear')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
