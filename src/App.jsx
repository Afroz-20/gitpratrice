import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import TaskForm from './components/TaskForm.jsx';
import FilterBar from './components/FilterBar.jsx';
import TaskList from './components/TaskList.jsx';
import './App.css';

const STORAGE_KEY = 'my-task-list';

// Load saved tasks from the browser (or start with a few examples).
function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch {
    // ignore broken or blocked storage
  }
  return [
    { id: 1, text: 'Install Git and VS Code', done: true },
    { id: 2, text: 'Make my first commit', done: false },
    { id: 3, text: 'Push to GitHub', done: false },
  ];
}

function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'done'

  // Save tasks whenever they change.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // ignore
    }
  }, [tasks]);

  function addTask(text) {
    setTasks([...tasks, { id: Date.now(), text, done: false }]);
  }

  function toggleTask(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  function clearDone() {
    setTasks(tasks.filter((t) => !t.done));
  }

  const visibleTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.done;
    if (filter === 'done') return t.done;
    return true;
  });

  const remaining = tasks.filter((t) => !t.done).length;

  return (
    <div className="app">
      <Header title="My Task List" remaining={remaining} total={tasks.length} />
      <TaskForm onAdd={addTask} />
      <FilterBar filter={filter} onChange={setFilter} onClearDone={clearDone} />
      <TaskList tasks={visibleTasks} onToggle={toggleTask} onDelete={deleteTask} />
    </div>
  );
}

export default App;
