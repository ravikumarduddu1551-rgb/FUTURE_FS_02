import React, { createContext, useContext, useState, useEffect } from 'react';

const CRMContext = createContext();

export const useCRM = () => useContext(CRMContext);

export const CRMProvider = ({ children }) => {
  const [contacts, setContacts] = useState([]);
  const [leads, setLeads] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch all data from Backend on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [contactsRes, leadsRes, tasksRes] = await Promise.all([
          fetch('/api/contacts'),
          fetch('/api/leads'),
          fetch('/api/tasks')
        ]);

        const contactsData = await contactsRes.json();
        const leadsData = await leadsRes.json();
        const tasksData = await tasksRes.json();

        setContacts(contactsData);
        setLeads(leadsData);
        setTasks(tasksData);
      } catch (error) {
        console.error("Failed to fetch CRM data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  // Actions with API integration
  const addContact = async (contact) => {
    try {
      const res = await fetch('/api/contacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contact)
      });
      const data = await res.json();
      setContacts(prev => [...prev, data]);
    } catch (error) {
      console.error("Add contact failed:", error);
    }
  };

  const deleteContact = async (id) => {
    try {
      await fetch(`/api/contacts/${id}`, { method: 'DELETE' });
      setContacts(prev => prev.filter(c => c.id !== id));
    } catch (error) {
      console.error("Delete contact failed:", error);
    }
  };

  const addLead = async (lead) => {
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead)
      });
      const data = await res.json();
      setLeads(prev => [...prev, data]);
    } catch (error) {
      console.error("Add lead failed:", error);
    }
  };

  const updateLeadStage = async (leadId, newStage) => {
    try {
      const res = await fetch(`/api/leads/${leadId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage: newStage })
      });
      const data = await res.json();
      setLeads(prev => prev.map(l => l.id === leadId ? data : l));
    } catch (error) {
      console.error("Update lead failed:", error);
    }
  };

  const deleteLead = async (id) => {
    try {
      await fetch(`/api/leads/${id}`, { method: 'DELETE' });
      setLeads(prev => prev.filter(l => l.id !== id));
    } catch (error) {
      console.error("Delete lead failed:", error);
    }
  };

  const addTask = async (task) => {
    try {
      const res = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(task)
      });
      const data = await res.json();
      setTasks(prev => [...prev, data]);
    } catch (error) {
      console.error("Add task failed:", error);
    }
  };

  const toggleTask = async (id) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed })
      });
      const data = await res.json();
      setTasks(prev => prev.map(t => t.id === id ? data : t));
    } catch (error) {
      console.error("Toggle task failed:", error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await fetch(`/api/tasks/${id}`, { method: 'DELETE' });
      setTasks(prev => prev.filter(t => t.id !== id));
    } catch (error) {
      console.error("Delete task failed:", error);
    }
  };

  return (
    <CRMContext.Provider value={{
      contacts, addContact, deleteContact,
      leads, addLead, updateLeadStage, deleteLead,
      tasks, addTask, toggleTask, deleteTask,
      isLoading
    }}>
      {children}
    </CRMContext.Provider>
  );
};
