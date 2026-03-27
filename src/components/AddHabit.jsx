import React, { useState } from 'react';
import './AddHabit.css';

const CATEGORIES = ['General', 'Health', 'Work', 'Learning', 'Fitness'];

const AddHabit = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('General');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd(name.trim(), category);
      setName('');
      setCategory('General');
    }
  };

  return (
    <form className="add-habit-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Add a new habit..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="habit-input"
        maxLength={50}
      />
      <select 
        value={category} 
        onChange={(e) => setCategory(e.target.value)}
        className="category-select"
      >
        {CATEGORIES.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
      <button type="submit" className="add-btn" disabled={!name.trim()}>
        + Add
      </button>
    </form>
  );
};

export default AddHabit;
