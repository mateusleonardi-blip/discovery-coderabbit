import React from 'react';

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-item-left">
        <div className="checkbox-wrapper" onClick={() => onToggle(todo.id)}>
          <div className="custom-checkbox">
            <span className="checkmark">✓</span>
          </div>
        </div>
        <div className="todo-text-container">
          <span className="todo-text">{todo.text}</span>
          <span className={`badge badge-${todo.category}`}>
            {todo.category}
          </span>
        </div>
      </div>
      <button 
        className="delete-button" 
        onClick={() => onDelete(todo.id)}
        aria-label="Excluir tarefa"
      >
        <svg 
          width="16" 
          height="16" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          <line x1="10" y1="11" x2="10" y2="17"></line>
          <line x1="14" y1="11" x2="14" y2="17"></line>
        </svg>
      </button>
    </div>
  );
}
