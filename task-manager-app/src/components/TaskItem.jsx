import { useState, useRef, useEffect } from 'react';

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(task.title);
  const editInputRef = useRef(null);

  // Auto-focus the edit field the moment editing starts
  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [isEditing]);

  const startEditing = (e) => {
    e.stopPropagation();
    setDraftTitle(task.title);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setDraftTitle(task.title);
    setIsEditing(false);
  };

  const saveEdit = () => {
    const trimmed = draftTitle.trim();
    if (trimmed && trimmed !== task.title) {
      onEdit(task.id, trimmed);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') saveEdit();
    if (e.key === 'Escape') cancelEditing();
  };

  if (isEditing) {
    return (
      <li className="task-item editing">
        <input
          ref={editInputRef}
          type="text"
          className="edit-input"
          value={draftTitle}
          onChange={(e) => setDraftTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          onClick={(e) => e.stopPropagation()}
        />
        <button className="icon-btn save" onClick={saveEdit} title="Save">
          ✔
        </button>
        <button className="icon-btn cancel" onClick={cancelEditing} title="Cancel">
          ✕
        </button>
      </li>
    );
  }

  return (
    <li
      className={`task-item ${task.completed ? 'completed' : ''}`}
      onClick={() => onToggle(task.id)}
    >
      <input type="checkbox" checked={task.completed} readOnly />
      <span className="task-title">{task.title}</span>
      <div className="task-actions">
        <button className="icon-btn edit" onClick={startEditing} title="Edit">
          ✎
        </button>
        <button
          className="icon-btn delete"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(task.id);
          }}
          title="Delete"
        >
          🗑
        </button>
      </div>
    </li>
  );
}
