import React from 'react';
import './AnalyticsView.css';

const AnalyticsView = ({ habits }) => {
  // Compute Stats
  const totalHabits = habits.length;
  
  const allCompletions = habits.reduce((sum, h) => sum + h.datesCompleted.length, 0);
  
  const bestOverallStreak = habits.reduce((max, h) => {
    return h.currentStreak > max ? h.currentStreak : max;
  }, 0);

  const getMostConsistent = () => {
    if (habits.length === 0) return null;
    return habits.reduce((prev, current) => 
      (prev.datesCompleted.length > current.datesCompleted.length) ? prev : current
    );
  };
  
  const mostConsistent = getMostConsistent();

  return (
    <section className="analytics-view">
      <h3>Lifetime Analytics 📈</h3>
      
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Habits Tracked</span>
          <span className="stat-value">{totalHabits}</span>
        </div>
        
        <div className="stat-card">
          <span className="stat-label">Total Completions</span>
          <span className="stat-value text-primary">{allCompletions}</span>
        </div>
        
        <div className="stat-card">
          <span className="stat-label">Best Active Streak</span>
          <span className="stat-value text-fire">{bestOverallStreak} 🔥</span>
        </div>
      </div>

      {mostConsistent && mostConsistent.datesCompleted.length > 0 && (
        <div className="highlight-card">
          <h4>MVP Habit 🏆</h4>
          <p>
            <strong>{mostConsistent.name}</strong> is your most consistent habit with 
            <span className="highlighted-text"> {mostConsistent.datesCompleted.length} completions</span>!
          </p>
        </div>
      )}

      <div className="habit-breakdown">
        <h4>Habit Breakdown</h4>
        {habits.length === 0 ? (
          <p className="no-data">Not enough data to show breakdown.</p>
        ) : (
          <div className="breakdown-list">
            {habits.map(h => (
              <div key={h.id} className="breakdown-item">
                <span className="breakdown-name">{h.name}</span>
                <span className="breakdown-category">{h.category}</span>
                <span className="breakdown-count">{h.datesCompleted.length} checks</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AnalyticsView;
