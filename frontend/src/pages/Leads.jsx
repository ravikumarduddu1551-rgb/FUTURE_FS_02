import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import Modal from '../components/Modal';
import { 
  Plus, 
  MoreHorizontal, 
  DollarSign, 
  Trash2,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

const LeadCard = ({ lead, onMove, onDelete }) => (
  <div className="lead-card card">
    <div className="lead-card-header">
      <div className="priority-badge" data-priority={lead.priority.toLowerCase()}>
        {lead.priority}
      </div>
      <div className="lead-card-actions">
        <button className="icon-btn-micro" onClick={() => onDelete(lead.id)}><Trash2 size={12} /></button>
        <button className="icon-btn-micro"><MoreHorizontal size={14} /></button>
      </div>
    </div>
    <h4 className="lead-name">{lead.name}</h4>
    <div className="lead-details">
      <div className="detail-item">
        <DollarSign size={13} />
        <span>{lead.value}</span>
      </div>
      <div className="lead-nav-actions">
         <select 
            value={lead.stage} 
            onChange={(e) => onMove(lead.id, e.target.value)}
            className="stage-selector"
         >
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
            <option value="proposal">Proposal</option>
            <option value="won">Won</option>
         </select>
      </div>
    </div>
  </div>
);

const Leads = () => {
  const { leads, addLead, updateLeadStage, deleteLead } = useCRM();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newLead, setNewLead] = useState({ name: '', value: '', priority: 'Medium', stage: 'new' });

  const columns = [
    { id: 'new', title: 'New' },
    { id: 'contacted', title: 'Contacted' },
    { id: 'qualified', title: 'Qualified' },
    { id: 'proposal', title: 'Proposal' },
    { id: 'won', title: 'Won' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newLead.name && newLead.value) {
      addLead(newLead);
      setNewLead({ name: '', value: '', priority: 'Medium', stage: 'new' });
      setIsModalOpen(false);
    }
  };

  return (
    <div className="leads-page">
      <div className="page-header">
        <div className="header-text">
          <h1>Deals Pipeline</h1>
          <p>Track and manage your sales opportunities.</p>
        </div>
        <div className="header-actions">
           <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} /> Add Deal
          </button>
        </div>
      </div>

      <div className="kanban-board">
        {columns.map((column) => (
          <div key={column.id} className="kanban-column">
            <div className="column-header">
              <div className="column-info">
                <h3>{column.title}</h3>
                <span className="count">{leads.filter(l => l.stage === column.id).length}</span>
              </div>
            </div>
            <div className="leads-list">
              {leads.filter(l => l.stage === column.id).map((lead) => (
                <LeadCard 
                  key={lead.id} 
                  lead={lead} 
                  onMove={updateLeadStage} 
                  onDelete={deleteLead}
                />
              ))}
              {leads.filter(l => l.stage === column.id).length === 0 && (
                <div className="empty-column">No deals here</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Create New Deal"
      >
        <form onSubmit={handleSubmit} className="crm-form">
          <div className="form-group">
            <label>Opportunity Name</label>
            <input 
              type="text" 
              required 
              value={newLead.name} 
              onChange={e => setNewLead({...newLead, name: e.target.value})} 
              placeholder="e.g. Zenify Corp Expansion"
            />
          </div>
          <div className="form-group">
            <label>Value ($)</label>
            <input 
              type="text" 
              required 
              value={newLead.value} 
              onChange={e => setNewLead({...newLead, value: e.target.value})} 
              placeholder="e.g. 50,000"
            />
          </div>
          <div className="form-group">
            <label>Priority</label>
            <select 
              value={newLead.priority} 
              onChange={e => setNewLead({...newLead, priority: e.target.value})}
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <div className="form-actions">
            <button type="button" className="toolbar-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary">Create Deal</button>
          </div>
        </form>
      </Modal>

      <style dangerouslySetInnerHTML={{ __html: `
        .leads-page {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          height: calc(100vh - 136px);
        }

        .header-actions {
          display: flex;
          gap: 1rem;
        }

        .kanban-board {
          display: flex;
          gap: 1.5rem;
          overflow-x: auto;
          padding-bottom: 2rem;
          height: 100%;
          align-items: flex-start;
        }

        .kanban-column {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          min-width: 280px;
          flex: 1;
        }

        .column-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 0.5rem;
        }

        .column-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .column-info h3 {
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
        }

        .column-info .count {
          font-size: 0.75rem;
          background: var(--surface-container);
          color: var(--text-muted);
          padding: 0.1rem 0.5rem;
          border-radius: var(--radius-full);
          font-weight: 600;
        }

        .leads-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          background: var(--surface-low);
          padding: 0.75rem;
          border-radius: var(--radius-lg);
          min-height: 200px;
        }

        .lead-card {
           padding: 1rem;
           background: white;
           box-shadow: var(--shadow-sm);
        }

        .lead-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
        }

        .lead-card-actions {
          display: flex;
          gap: 0.25rem;
        }

        .priority-badge { font-size: 0.65rem; font-weight: 700; text-transform: uppercase; padding: 0.15rem 0.4rem; border-radius: var(--radius-sm); }
        .priority-badge[data-priority="high"] { background: rgba(244, 63, 94, 0.1); color: #F43F5E; }
        .priority-badge[data-priority="medium"] { background: rgba(245, 158, 11, 0.1); color: #F59E0B; }
        .priority-badge[data-priority="low"] { background: rgba(100, 116, 139, 0.1); color: #64748B; }

        .lead-name { font-size: 0.9375rem; font-weight: 600; margin-bottom: 0.75rem; }

        .lead-details {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .detail-item {
          display: flex;
          align-items: center;
          gap: 0.1rem;
          font-size: 0.8125rem;
          font-weight: 600;
          color: var(--primary);
        }

        .stage-selector {
           font-size: 0.75rem;
           padding: 0.2rem;
           border-radius: var(--radius-sm);
           border: 1px solid var(--surface-container);
           outline: none;
           background: var(--bg-main);
           cursor: pointer;
        }

        .empty-column {
          display: flex; align-items: center; justify-content: center;
          height: 100px; border: 2px dashed var(--surface-container);
          border-radius: var(--radius-md); color: var(--text-muted); font-size: 0.75rem;
        }

        .icon-btn-micro { background: transparent; color: var(--text-muted); padding: 2px; }
        .icon-btn-micro:hover { color: var(--primary); }

        .crm-form { display: flex; flex-direction: column; gap: 1.25rem; }
        .form-group { display: flex; flex-direction: column; gap: 0.5rem; }
        .form-group label { font-size: 0.875rem; font-weight: 600; }
        .form-group input, .form-group select { padding: 0.75rem; border-radius: var(--radius-md); border: 1px solid var(--surface-container); }
        .form-actions { display: flex; justify-content: flex-end; gap: 1rem; }
      `}} />
    </div>
  );
};

export default Leads;
