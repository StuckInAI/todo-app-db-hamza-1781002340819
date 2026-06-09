import { useMemo, useState } from 'react';
import { useTodos } from '@/hooks/useTodos';
import type { Filter } from '@/types';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import FilterBar from '@/components/FilterBar';
import styles from './HomePage.module.css';
import { ListTodo } from 'lucide-react';

export default function HomePage() {
  const { todos, addTodo, toggleTodo, deleteTodo, updateTodo, clearCompleted } = useTodos();
  const [filter, setFilter] = useState<Filter>('all');

  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.length - activeCount;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.titleRow}>
            <ListTodo size={32} className={styles.icon} />
            <h1 className={styles.title}>My Todos</h1>
          </div>
          <p className={styles.subtitle}>
            Saved locally in your browser
          </p>
        </header>

        <div className={styles.card}>
          <TodoInput onAdd={addTodo} />

          <FilterBar
            filter={filter}
            onFilterChange={setFilter}
            activeCount={activeCount}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />

          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onUpdate={updateTodo}
          />
        </div>

        <footer className={styles.footer}>
          <span>{todos.length} total · {activeCount} active · {completedCount} done</span>
        </footer>
      </div>
    </div>
  );
}
