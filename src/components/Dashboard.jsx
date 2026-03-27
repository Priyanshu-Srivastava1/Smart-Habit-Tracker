import React, { useState } from 'react';
import HabitCard from './HabitCard';
import AddHabit from './AddHabit';
import AnalyticsView from './AnalyticsView';
import { getTodayString } from '../utils/dateUtils';
import './Dashboard.css';

const Dashboard = ({ habits, onAdd, onRemove, onToggleDay, onUpdateNote, userStats }) => {
  const [showAnalytics, setShowAnalytics] = useState(false);
  const today = getTodayString();
  
  // Calculate analytics
  const totalHabits = habits.length;
  const completedToday = habits.filter(h => h.datesCompleted.includes(today)).length;
  const progressPercentage = totalHabits === 0 ? 0 : Math.round((completedToday / totalHabits) * 100);
  
  // Motivational message
  const getMotivationalMessage = () => {
    if (totalHabits === 0) return "Add your first habit to get started!";
    if (progressPercentage === 100) return "Incredible! You crushed all your habits today! 🔥";
    if (progressPercentage >= 50) return "You're over halfway there! Keep it up! 💪";
    if (progressPercentage > 0) return "Good start! Don't lose momentum. 🚀";
    return "Time to get started on your daily goals. You got this! ✨";
  };

  const { level, xp, xpForNextLevel, xpProgress } = userStats;
  const xpPercentage = Math.round((xpProgress / 100) * 100);

  return (
    <main className="dashboard-container">
      <section className="dashboard-header">
        <div className="summary-card">
          <div className="header-actions">
            <h2>Daily Progress</h2>
            <button 
              className="toggle-view-btn" 
              onClick={() => setShowAnalytics(!showAnalytics)}
            >
              {showAnalytics ? '🏠 Dashboard' : '📊 Analytics'}
            </button>
          </div>
          
          {!showAnalytics && (
            <>
              <div className="progress-container">
                <div className="progress-bar-bg">
                  <div 
                    className="progress-bar-fill" 
                    style={{ width: `${progressPercentage}%` }}
                  ></div>
                </div>
                <div className="progress-stats">
                  <span>{completedToday} / {totalHabits} Completed</span>
                  <span>{progressPercentage}%</span>
                </div>
              </div>
              <p className="motivational-message">{getMotivationalMessage()}</p>
              
              <div className="level-container">
                <div className="level-header">
                  <span className="level-badge">Level {level}</span>
                  <span className="xp-text">{xp} Total XP</span>
                </div>
                <div className="xp-bar-bg">
                  <div 
                    className="xp-bar-fill" 
                    style={{ width: `${xpPercentage}%` }}
                  ></div>
                </div>
                <div className="xp-subtext">
                  {100 - xpProgress} XP to Level {level + 1}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {showAnalytics ? (
        <AnalyticsView habits={habits} />
      ) : (
        <>
          <section className="add-habit-section">
            <AddHabit onAdd={onAdd} />
          </section>

          <section className="habits-list">
            {habits.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">🌱</div>
                <h3>No Habits Yet</h3>
                <p>Start tracking your daily routines by adding a habit above.</p>
              </div>
            ) : (
              habits.map(habit => (
                <HabitCard 
                  key={habit.id} 
                  habit={habit} 
                  onToggleDay={onToggleDay}
                  onRemove={onRemove}
                  onUpdateNote={onUpdateNote}
                />
              ))
            )}
          </section>
        </>
      )}
    </main>
  );
};

export default Dashboard;
