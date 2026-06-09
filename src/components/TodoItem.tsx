import { useState } from 'react';
import { Check, Pencil, Trash2, X } from 'lucide-react';
import clsx from 'clsx';
import type { Todo } from '@/types';
import styles from './TodoItem.module.css';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onUpdate }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const saveEdit = () => {
    if (draft.trim() && draft.trim() !== todo.text) {
      onUpdate(todo.id, draft);
    } else {
      setDraft(todo.text);
    }
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setDraft(todo.text);
    setIsEditing(false);
  };

  return (
    <li className={styles.item}>
      <button
        type="button"
        className={clsx(styles.checkbox, todo.completed && styles.checked)}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark as not done' : 'Mark as done'}
      >
        {todo.completed && <Check size={14} />}
      </button>

      {isEditing ? (
        <input
          autoFocus
          className={styles.editInput}
          value={draft}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraft(e.target.value)}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Enter') saveEdit();
            if (e.key === 'Escape') cancelEdit();
          }}
          onBlur={saveEdit}
        />
      ) : (
        <span
          className={clsx(styles.text, todo.completed && styles.textDone)}
          onDoubleClick={() => setIsEditing(true)}
        >
          {todo.text}
        </span>
      )}

      <div className={styles.actions}>
        {isEditing ? (
          <button
            type="button"
            className={styles.iconBtn}
            onMouseDown={(e: React.MouseEvent<HTMLButtonElement>) => e.preventDefault()}
            onClick={cancelEdit}
            aria-label="Cancel edit"
          >
            <X size={16} />
          </button>
        ) : (
          <button
            type="button"
            className={styles.iconBtn}
            onClick={() => setIsEditing(true)}
            aria-label="Edit todo"
          >
            <Pencil size={16} />
          </button>
        )}
        <button
          type="button"
          className={clsx(styles.iconBtn, styles.danger)}
          onClick={() => onDelete(todo.id)}
          aria-label="Delete todo"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </li>
  );
}
