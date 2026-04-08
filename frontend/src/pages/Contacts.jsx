import React, { useState } from 'react';
import { useCRM } from '../context/CRMContext';
import Modal from '../components/Modal';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Mail, 
  Phone, 
  Trash2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Contacts = () => {
  const { contacts, addContact, deleteContact } = useCRM();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', email: '', company: '', status: 'Active' });

  const filteredContacts = contacts.filter(contact => 
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newContact.name && newContact.email) {
      addContact(newContact);
      setNewContact({ name: '', email: '', company: '', status: 'Active' });
      setIsModalOpen(false);
    }
  };

  return (
    <div className="contacts-page">
      <div className="page-header">
        <div className="header-text">
          <h1>Contacts</h1>
          <p>Manage and track your customer relationships.</p>
        </div>
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={18} /> Add Contact
        </button>
      </div>

      <div className="contacts-toolbar card">
        <div className="search-bar">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search by name or company..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="toolbar-actions">
          <button className="toolbar-btn">
            <Filter size={18} /> Filters
          </button>
          <button className="toolbar-btn">Sort: Newest</button>
        </div>
      </div>

      <div className="contacts-container card">
        <table className="contacts-table">
          <thead>
            <tr>
              <th>Contact Name</th>
              <th>Company</th>
              <th>Status</th>
              <th>Last Contacted</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredContacts.map((contact) => (
              <tr key={contact.id}>
                <td>
                  <div className="contact-info">
                    <div className="avatar-small">{contact.avatar}</div>
                    <div>
                      <p className="name">{contact.name}</p>
                      <p className="email">{contact.email}</p>
                    </div>
                  </div>
                </td>
                <td>{contact.company}</td>
                <td>
                  <span className={`status-badge ${contact.status.toLowerCase()}`}>
                    {contact.status}
                  </span>
                </td>
                <td>{contact.lastContact}</td>
                <td>
                  <div className="action-btns">
                    <button className="icon-btn-small" title="Email"><Mail size={16} /></button>
                    <button className="icon-btn-small" onClick={() => deleteContact(contact.id)} title="Delete"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredContacts.length === 0 && (
              <tr>
                <td colSpan="5" className="empty-state">No contacts found matching your search.</td>
              </tr>
            )}
          </tbody>
        </table>

        <div className="pagination">
          <p className="pagination-info">Showing {filteredContacts.length} of {contacts.length} contacts</p>
          <div className="pagination-controls">
            <button className="pagination-btn disabled"><ChevronLeft size={18} /></button>
            <button className="pagination-btn active">1</button>
            <button className="pagination-btn"><ChevronRight size={18} /></button>
          </div>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Add New Contact"
      >
        <form onSubmit={handleSubmit} className="crm-form">
          <div className="form-group">
            <label>Name</label>
            <input 
              type="text" 
              required 
              value={newContact.name} 
              onChange={e => setNewContact({...newContact, name: e.target.value})} 
              placeholder="e.g. John Doe"
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              required 
              value={newContact.email} 
              onChange={e => setNewContact({...newContact, email: e.target.value})} 
              placeholder="john@example.com"
            />
          </div>
          <div className="form-group">
            <label>Company</label>
            <input 
              type="text" 
              value={newContact.company} 
              onChange={e => setNewContact({...newContact, company: e.target.value})} 
              placeholder="Company Name"
            />
          </div>
          <div className="form-group">
            <label>Status</label>
            <select 
              value={newContact.status} 
              onChange={e => setNewContact({...newContact, status: e.target.value})}
            >
              <option value="Active">Active</option>
              <option value="Lead">Lead</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
          <div className="form-actions">
            <button type="button" className="toolbar-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
            <button type="submit" className="btn-primary">Create Contact</button>
          </div>
        </form>
      </Modal>

      <style dangerouslySetInnerHTML={{ __html: `
        .contacts-page {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .page-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .header-text h1 {
          font-size: 1.875rem;
        }

        .header-text p {
          color: var(--text-muted);
        }

        .contacts-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 1.5rem;
          background: white;
        }

        .search-bar {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: var(--bg-main);
          padding: 0.5rem 1rem;
          border-radius: var(--radius-md);
          width: 320px;
        }

        .search-bar input {
          border: none;
          background: transparent;
          outline: none;
          font-family: var(--font-ui);
          font-size: 0.875rem;
          width: 100%;
        }

        .toolbar-actions {
          display: flex;
          gap: 0.75rem;
        }

        .toolbar-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: white;
          border: 1px solid var(--surface-container);
          border-radius: var(--radius-md);
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-muted);
        }

        .contacts-container {
          padding: 0;
          overflow: hidden;
        }

        .contacts-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .contacts-table th {
          background: var(--bg-main);
          padding: 1rem 1.5rem;
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--text-muted);
          font-weight: 600;
        }

        .contacts-table td {
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid var(--surface-container);
          font-size: 0.875rem;
        }

        .contact-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .avatar-small {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--primary-gradient);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 0.75rem;
        }

        .status-badge {
          font-size: 0.7rem;
          padding: 0.25rem 0.6rem;
          border-radius: var(--radius-full);
          font-weight: 600;
        }

        .status-badge.active { background: rgba(16, 185, 129, 0.1); color: #10B981; }
        .status-badge.lead { background: rgba(79, 70, 229, 0.1); color: #4F46E5; }
        .status-badge.inactive { background: rgba(100, 116, 139, 0.1); color: #64748B; }

        .action-btns {
          display: flex;
          gap: 0.5rem;
        }

        .icon-btn-small {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          color: var(--text-muted);
        }

        .icon-btn-small:hover {
          background: var(--bg-main);
          color: var(--primary);
        }

        .empty-state {
          text-align: center;
          padding: 3rem !important;
          color: var(--text-muted);
        }

        .crm-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        .form-group input, .form-group select {
          padding: 0.75rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--surface-container);
          font-family: var(--font-ui);
          outline: none;
        }

        .form-group input:focus {
          border-color: var(--primary);
        }

        .form-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 1rem;
        }

        .pagination {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          background: var(--bg-main);
        }

        .pagination-info { font-size: 0.875rem; color: var(--text-muted); }
        .pagination-controls { display: flex; gap: 0.5rem; }
        .pagination-btn {
          width: 32px; height: 32px; border-radius: var(--radius-md);
          display: flex; align-items: center; justify-content: center;
          background: white; border: 1px solid var(--surface-container);
          font-size: 0.875rem; color: var(--text-muted);
        }
        .pagination-btn.active { background: var(--primary); color: white; }
      `}} />
    </div>
  );
};

export default Contacts;
