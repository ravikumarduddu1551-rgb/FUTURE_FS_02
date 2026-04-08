import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  Plus, 
  Trash2,
  Calendar as CalendarIcon,
  Tag
} from 'lucide-react';

const Tasks = () => {
  const { tasks, addTask, toggleTask, deleteTask } = useCRM();
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleAddTask = (e) => {
    e.preventDefault();
    if (newTaskTitle.trim()) {
      addTask({
        title: newTaskTitle,
        related: 'New',
        due: 'Today, 6:00 PM',
        priority: 'Medium'
      });
      setNewTaskTitle('');
    }
  };

  return (
    <div className="tasks-page">
      <div className="page-header">
        <div className="header-text">
          <h1>Tasks</h1>
          <p>Organize your work and stay on top of your deals.</p>
        </div>
        <button className="btn-primary" onClick={() => document.getElementById('quick-add-input').focus()}>
          <Plus size={18} /> New Task
        </button>
      </div>

      <div className="task-input-section card">
        <form className="quick-add" onSubmit={handleAddTask}>
          <Circle size={20} className="add-icon" />
          <input 
            id="quick-add-input"
            type="text" 
            placeholder="Add a new task (e.g., 'Follow up with Sarah next Tuesday')" 
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
          />
          <div className="input-options">
             <button type="button" className="option-btn"><CalendarIcon size={16} /></button>
             <button type="submit" className="btn-primary-small">Add</button>
          </div>
        </form>
      </div>

      <div className="tasks-container">
        <div className="tasks-group">
          <h3>Active Tasks</h3>
          <div className="tasks-list">
            {tasks.filter(t => !t.completed).map(task => (
              <div key={task.id} className="task-item card">
                <button className="check-btn" onClick={() => toggleTask(task.id)}>
                   <Circle size={22} className="check-circle" />
                </button>
                <div className="task-content">
                   <p className="task-title">{task.title}</p>
                   <div className="task-meta">
                      <span className="related">@{task.related}</span>
                      <span className="due-date"><Clock size={12} /> {task.due}</span>
                      <span className={`priority-tag ${task.priority.toLowerCase()}`}>{task.priority}</span>
                   </div>
                </div>
                <button className="action-btn-small" onClick={() => deleteTask(task.id)}><Trash2 size={16} /></button>
              </div>
            ))}
            {tasks.filter(t => !t.completed).length === 0 && (
              <p className="empty-state">No active tasks. Time to relax!</p>
            )}
          </div>
        </div>

        <div className="tasks-group completed">
          <h3>Completed</h3>
          <div className="tasks-list">
             {tasks.filter(t => t.completed).map(task => (
              <div key={task.id} className="task-item card done">
                <button className="check-btn" onClick={() => toggleTask(task.id)}>
                   <CheckCircle2 size={22} className="check-circle checked" />
                </button>
                <div className="task-content">
                   <p className="task-title">{task.title}</p>
                </div>
                <button className="action-btn-small" onClick={() => deleteTask(task.id)}><Trash2 size={16} /></button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .tasks-page {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          max-width: 900px;
          margin: 0 auto;
        }

        .task-input-section {
          padding: 0.75rem 1.25rem;
        }

        .quick-add {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .quick-add input {
          flex: 1;
          border: none;
          outline: none;
          font-family: var(--font-ui);
          font-size: 1rem;
          background: transparent;
        }

        .input-options {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .btn-primary-small {
          background: var(--primary);
          color: white;
          padding: 0.4rem 1rem;
          border-radius: var(--radius-md);
          font-size: 0.8125rem;
          font-weight: 600;
        }

        .tasks-container {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        .tasks-group h3 {
          font-size: 0.875rem;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 1rem;
        }

        .tasks-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .task-item {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 1.25rem;
          background: white;
        }

        .task-item.done {
          opacity: 0.6;
        }

        .check-btn { background: transparent; }
        .check-circle { color: var(--surface-container); }
        .check-circle.checked { color: var(--success); }

        .task-content { flex: 1; }
        .task-title { font-weight: 500; font-size: 1rem; margin-bottom: 0.25rem; }
        .task-item.done .task-title { text-decoration: line-through; color: var(--text-muted); }

        .task-meta { display: flex; align-items: center; gap: 1rem; font-size: 0.75rem; }
        .related { color: var(--primary); background: rgba(79, 70, 229, 0.08); padding: 0.1rem 0.4rem; border-radius: var(--radius-sm); }
        .due-date { display: flex; align-items: center; gap: 0.25rem; color: var(--text-muted); }

        .priority-tag { padding: 0.1rem 0.4rem; border-radius: var(--radius-sm); text-transform: uppercase; font-size: 0.65rem; font-weight: 700; }
        .priority-tag.high { background: rgba(244, 63, 94, 0.1); color: #F43F5E; }
        .priority-tag.medium { background: rgba(245, 158, 11, 0.1); color: #F59E0B; }
        .priority-tag.low { background: rgba(100, 116, 139, 0.1); color: #64748B; }

        .action-btn-small { background: transparent; color: var(--text-muted); }
        .empty-state { text-align: center; color: var(--text-muted); padding: 2rem; border: 1px dashed var(--surface-container); border-radius: var(--radius-md); }
      `}} />
    </div>
  );
};

export default Tasks;
