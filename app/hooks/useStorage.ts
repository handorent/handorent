'use client';

import { useState, useEffect } from 'react';
import { SchoolState } from '@/app/types';

const STORAGE_KEY = 'timetable-master-state';

const initialState: SchoolState = {
  teachers: [],
  subjects: [],
  rooms: [],
  grades: [],
  timetable: [],
};

export function useStorage() {
  const [state, setState] = useState<SchoolState>(initialState);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setState(parsed);
      } catch (e) {
        console.error('Failed to parse saved state', e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state, isLoaded]);

  const updateState = (updater: (prev: SchoolState) => SchoolState) => {
    setState(prev => updater(prev));
  };

  return { state, updateState, isLoaded };
}
