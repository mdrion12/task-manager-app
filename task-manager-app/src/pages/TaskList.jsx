import { useState, useEffect, useRef, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import TaskItem from '../components/TaskItem';
import FilterBar from '../components/FilterBar';

export default function TaskList() {
  // Tasks persist to localStorage so they survive a page refresh
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [newTitle, setNewTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const inputRef = useRef(null);
  const countRef = useRef(null);
  const hasFetchedOnce = useRef(false);

  // Auto-focus the input field when the page loads
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Fetch a sample task list on load, only if localStorage was empty
  // (so we don't overwrite a returning user's saved tasks with the sample set)
  useEffect(() => {
    async function fetchTasks() {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/todos?_limit=5'
        );
        const data = await response.json();
        setTasks(data);
      } catch (error) {
        console.error('Failed to fetch tasks:', error);
      } finally {
        setLoading(false);
      }
    }

    if (!hasFetchedOnce.current) {
      hasFetchedOnce.current = true;
      if (tasks.length === 0) {
        fetchTasks();
      } else {
        setLoading(false);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the task count ref in sync via innerText (practice with useRef)
  useEffect(() => {
    if (countRef.current) {
      const completedCount = tasks.filter((t) => t.completed).length;
      countRef.current.innerText = `${completedCount} / ${tasks.length} completed`;
    }
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;

    const newTask = {
      id: Date.now(),
      title: trimmed,
      completed: false,
    };

    // Immutable update using spread operator
    setTasks((prevTasks) => [...prevTasks, newTask]);
    setNewTitle('');
    inputRef.current?.focus();
  };

  const handleToggleComplete = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete a task immutably by filtering it out into a new array
  const handleDeleteTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  // Edit a task's title immutably
  const handleEditTask = (id, newTitleValue) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, title: newTitleValue } : task
      )
    );
  };

  const handleClearCompleted = () => {
    setTasks((prevTasks) => prevTasks.filter((task) => !task.completed));
  };

  // Derived, filtered list -- recalculated only when tasks or filter change
  const visibleTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((t) => !t.completed);
    if (filter === 'completed') return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  const hasCompleted = tasks.some((t) => t.completed);

  return (
    <div className="container">
      <h1>My Tasks</h1>

      <p className="task-count" ref={countRef}>
        0 / 0 completed
      </p>

      <form className="task-form" onSubmit={handleAddTask}>
        <input
          ref={inputRef}
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Add a new task..."
        />
        <button type="submit">Add</button>
      </form>

      {tasks.length > 0 && (
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          onClearCompleted={handleClearCompleted}
          hasCompleted={hasCompleted}
        />
      )}

      {loading ? (
        <p className="loading">Loading tasks...</p>
      ) : visibleTasks.length === 0 ? (
        <p className="empty-state">
          {tasks.length === 0
            ? 'No tasks yet. Add one above!'
            : 'No tasks match this filter.'}
        </p>
      ) : (
        <ul className="task-list">
          {visibleTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggleComplete}
              onDelete={handleDeleteTask}
              onEdit={handleEditTask}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
