'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Users,
  BookOpen,
  DoorOpen,
  GraduationCap,
  CalendarDays,
  Home
} from 'lucide-react';

const navItems = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Teachers', href: '/teachers', icon: Users },
  { name: 'Subjects', href: '/subjects', icon: BookOpen },
  { name: 'Rooms', href: '/rooms', icon: DoorOpen },
  { name: 'Grades/Classes', href: '/grades', icon: GraduationCap },
  { name: 'Timetable', href: '/timetable', icon: CalendarDays },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-gray-900 text-white h-screen flex flex-col fixed left-0 top-0">
      <div className="p-6 text-2xl font-bold border-b border-gray-800">
        Timetable Master
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <item.icon size={20} />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-gray-800 text-xs text-gray-500 text-center">
        &copy; 2024 Timetable Master
      </div>
    </div>
  );
}
