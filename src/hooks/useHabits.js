import { useState, useEffect } from 'react';
import { calculateStreak } from '../utils/dateUtils';

const STORAGE_KEY = 'smart_habits_data';
const XP_STORAGE_KEY = 'smart_habits_xp';

export const useHabits = () => {
  const [habits, setHabits] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      let parsed = saved ? JSON.parse(saved) : [];
      // Migration for notes and category
      return parsed.map(h => ({
        ...h,
        category: h.category || 'General',
        notes: h.notes || {}
      }));
    } catch (e) {
      console.error('Failed to load habits', e);
      return [];
    }
  });

  const [xp, setXp] = useState(() => {
    try {
      const savedXp = localStorage.getItem(XP_STORAGE_KEY);
      return savedXp ? parseInt(savedXp, 10) : 0;
    } catch (e) {
      return 0;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem(XP_STORAGE_KEY, xp.toString());
  }, [xp]);

  const addHabit = (name, category = 'General') => {
    if (!name.trim()) return;
    
    const newHabit = {
      id: Date.now().toString(),
      name: name.trim(),
      category,
      datesCompleted: [],
      notes: {},
      createdAt: new Date().toISOString()
    };
    
    setHabits(prev => [...prev, newHabit]);
  };

  const removeHabit = (id) => {
    setHabits(prev => prev.filter(h => h.id !== id));
  };

  const toggleHabitDay = (id, dateStr) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === id) {
        let updatedDates = [...habit.datesCompleted];
        let gainedXp = 0;
        
        if (updatedDates.includes(dateStr)) {
          updatedDates = updatedDates.filter(d => d !== dateStr);
          gainedXp = -10; // Lose XP for unchecking
        } else {
          updatedDates.push(dateStr);
          gainedXp = 10; // Gain XP for checking
          
          // Bonus XP for streaks
          const tempStreak = calculateStreak(updatedDates);
          if (tempStreak > 0 && tempStreak % 5 === 0) {
            gainedXp += 50;
          }
        }
        
        setXp(prevXp => Math.max(0, prevXp + gainedXp));
        return { ...habit, datesCompleted: updatedDates };
      }
      return habit;
    }));
  };

  const updateHabitNote = (id, dateStr, note) => {
    setHabits(prev => prev.map(habit => {
      if (habit.id === id) {
        return {
          ...habit,
          notes: {
            ...habit.notes,
            [dateStr]: note
          }
        };
      }
      return habit;
    }));
  };

  const getHabitsWithStreak = () => {
    return habits.map(habit => ({
      ...habit,
      currentStreak: calculateStreak(habit.datesCompleted)
    }));
  };

  const level = Math.floor(xp / 100) + 1;
  const xpForNextLevel = level * 100;
  const xpProgress = xp % 100;

  return {
    habits: getHabitsWithStreak(),
    addHabit,
    removeHabit,
    toggleHabitDay,
    updateHabitNote,
    userStats: { xp, level, xpForNextLevel, xpProgress }
  };
};
