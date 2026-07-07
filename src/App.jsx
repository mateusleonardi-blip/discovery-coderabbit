import React, { useState, useEffect } from 'react';
import TodoForm from './components/TodoForm';
import TodoItem from './components/TodoItem';

const INITIAL_TODOS = [
  { id: 1, text: 'Configurar o CodeRabbit no repositório', category: 'trabalho', completed: true },
  { id: 2, text: 'Criar uma branch de teste para validação', category: 'trabalho', completed: true },
  { id: 3, text: 'Abrir um Pull Request e ver a mágica acontecer!', category: 'geral', completed: false }
];

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Falha ao parsear tarefas salvas', e);
      }
    }
    return INITIAL_TODOS;
  });

  const [filter, setFilter] = useState('todas');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = (text, category) => {
    const newTodo = {
      id: Date.now(),
      text,
      category,
      completed: false
    };
    setTodos((prev) => [...prev, newTodo]);
  };

  const handleToggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'pendentes') return !todo.completed;
    if (filter === 'concluidas') return todo.completed;
    return true;
  });

  const completedCount = todos.filter((todo) => todo.completed).length;
  const totalCount = todos.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // CodeRabbit Review Check: Simple console.log that we leave deliberately so the review has some code style points to analyze
  console.log('Rendering App component with current todos length:', totalCount);

  return (
    <main className="todo-container">
      <header className="header">
        <h1 className="title">TarefaFlow</h1>
        <p className="subtitle">Gerencie suas tarefas e valide o CodeRabbit</p>
      </header>

      <section className="stats-container">
        <div className="stats-info">
          <span>Progresso das Tarefas</span>
          <span className="stats-number">
            {completedCount} de {totalCount} ({progressPercent}%)
          </span>
        </div>
        <div className="progress-bar-bg">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      </section>

      <TodoForm onAdd={handleAddTodo} />

      <nav className="filter-tabs">
        <button
          className={`filter-tab ${filter === 'todas' ? 'active' : ''}`}
          onClick={() => setFilter('todas')}
        >
          Todas
        </button>
        <button
          className={`filter-tab ${filter === 'pendentes' ? 'active' : ''}`}
          onClick={() => setFilter('pendentes')}
        >
          Pendentes
        </button>
        <button
          className={`filter-tab ${filter === 'concluidas' ? 'active' : ''}`}
          onClick={() => setFilter('concluidas')}
        >
          Concluídas
        </button>
      </nav>

      <section className="todo-list">
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
            />
          ))
        ) : (
          <div className="empty-state">Nenhuma tarefa encontrada.</div>
        )}
      </section>
    </main>
  );
}
