import React from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import { useHabits } from './hooks/useHabits';
import './App.css';

function App() {
  const { habits, addHabit, removeHabit, toggleHabitDay, updateHabitNote, userStats } = useHabits();

  return (
    <div className="app-wrapper">
      <Header />
      <Dashboard 
        habits={habits} 
        onAdd={addHabit} 
        onRemove={removeHabit}
        onToggleDay={toggleHabitDay}
        onUpdateNote={updateHabitNote}
        userStats={userStats}
      />
    </div>
  );
}

export default App;
