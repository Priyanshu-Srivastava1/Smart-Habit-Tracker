import React, { useState } from 'react';
import { getTodayString, getLast7Days, getShortDayName } from '../utils/dateUtils';
import './HabitCard.css';

const HabitCard = ({ habit, onToggleDay, onRemove, onUpdateNote }) => {
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [noteText, setNoteText] = useState(habit.notes[getTodayString()] || '');
  
  const today = getTodayString();
  const past7Days = getLast7Days().reverse();
  const isCompletedToday = habit.datesCompleted.includes(today);

  const getCategoryColor = (cat) => {
    switch(cat) {
      case 'Health': return 'category-health';
      case 'Work': return 'category-work';
      case 'Learning': return 'category-learning';
      case 'Fitness': return 'category-fitness';
      default: return 'category-general';
    }
  };

  const handleNoteSave = () => {
    onUpdateNote(habit.id, today, noteText);
    setShowNoteInput(false);
  };

  return (
    <div className={`habit-card ${isCompletedToday ? 'completed' : ''} ${getCategoryColor(habit.category)}`}>
      <div className="habit-header">
        <div className="habit-name-group">
          <button 
            className={`complete-btn ${isCompletedToday ? 'active' : ''}`}
            onClick={() => onToggleDay(habit.id, today)}
            aria-label="Toggle completion"
          >
            {isCompletedToday && <span className="checkmark">✓</span>}
          </button>
          <div className="habit-title-area">
            <h3 className="habit-name">{habit.name}</h3>
            <span className={`category-badge ${getCategoryColor(habit.category)}`}>{habit.category}</span>
          </div>
        </div>
        
        <div className="habit-actions">
          {isCompletedToday && (
             <button className="note-toggle-btn" onClick={() => setShowNoteInput(!showNoteInput)} title="Add Daily Note">
               📝
             </button>
          )}
          <div className={`streak-badge ${habit.currentStreak > 0 ? 'active' : ''}`}>
            🔥 {habit.currentStreak} Day{habit.currentStreak !== 1 ? 's' : ''}
          </div>
          <button className="remove-btn" onClick={() => onRemove(habit.id)} title="Delete Habit">
            ×
          </button>
        </div>
      </div>

      {showNoteInput && isCompletedToday && (
        <div className="note-input-container">
          <input 
            type="text" 
            placeholder="How did it go today?" 
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            className="note-input"
          />
          <button className="save-note-btn" onClick={handleNoteSave}>Save</button>
        </div>
      )}

      <div className="weekly-tracker">
        {past7Days.map(dateStr => {
          const isCompleted = habit.datesCompleted.includes(dateStr);
          const isToday = dateStr === today;
          return (
            <div key={dateStr} className="day-circle-container">
               <span className="day-label">{isToday ? 'Today' : getShortDayName(dateStr)}</span>
               <button
                 className={`day-circle ${isCompleted ? 'completed' : ''} ${isToday ? 'today' : ''}`}
                 onClick={() => onToggleDay(habit.id, dateStr)}
                 title={habit.notes[dateStr] ? `Note: ${habit.notes[dateStr]}` : dateStr}
               >
                 {isCompleted && <span className="small-check">✓</span>}
               </button>
               {habit.notes[dateStr] && <span className="has-note-dot"></span>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HabitCard;
